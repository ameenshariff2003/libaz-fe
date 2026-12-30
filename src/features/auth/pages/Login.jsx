import { useState } from "react";
import { AuthLayout, Field, Icon, SubmitButton } from "./AuthShared";
import { useAuth } from "../hook/useAuth";
import { useNavigate } from "react-router";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const {handelLogin} = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: "", password: "", remember: true });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  // Basic client-side validation — tighten as needed
  const validate = () => {
    const er = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address";
    if (form.password.length < 6) er.password = "Password must be at least 6 characters";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleLogin = async () => {
    try {
        handelLogin(form)
        .then(()=>{
            navigate("/")
        })
        
    } catch (error) {
        console.log(error)
        
    }

    
    
    // TODO: dispatch(loginUser({ email: form.email, password: form.password, remember: form.remember }))
    // TODO: API call + redirect
  };

  const handleGoogle = () => {
    // TODO: Google auth
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await handleLogin();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      mode="login"
      title="Welcome back"
      subtitle="Log in to track orders, save favourites and check out faster."
      onGoogle={handleGoogle}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field
          icon={Icon.mail}
          type="email"
          label="Email address"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
        />

        <Field
          icon={Icon.lock}
          type={showPassword ? "text" : "password"}
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="••••••••"
          autoComplete="current-password"
          error={errors.password}
          right={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="rounded-md p-1 text-neutral-400 transition hover:text-neutral-800"
            >
              {showPassword ? Icon.eyeOff : Icon.eye}
            </button>
          }
        />

        <div className="flex items-center justify-between pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-neutral-600">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
              className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
            />
            Remember me
          </label>
          <a href="/forgot-password" className="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline">
            Forgot password?
          </a>
        </div>

        <SubmitButton loading={loading}>Log in</SubmitButton>
      </form>
    </AuthLayout>
  );
}
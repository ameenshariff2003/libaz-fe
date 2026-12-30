import { useState } from "react";
import { AuthLayout, Field, Icon, SubmitButton } from "./AuthShared";
import { useAuth } from "../hook/useAuth";
import { useNavigate} from "react-router";

export default function Signup() {
    const {handelRegister} = useAuth()
    const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    contact: "",
    password: "",
    terms: false,
  });
      


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  // Basic client-side validation — tighten as needed
  const validate = () => {
    const er = {};
    if (!form.fullName.trim()) er.name = "Please enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address";
    if (form.contact && !/^[0-9+\-\s]{7,15}$/.test(form.contact)) er.contact = "Enter a valid phone number";
    if (form.password.length < 6) er.password = "Password must be at least 6 characters";
    if (!form.terms) er.terms = "Please accept the terms to continue";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSignup = async () => {

   await handelRegister(form)

   navigate("/")


    // TODO: dispatch(registerUser({ name: form.name, email: form.email, phone: form.phone, password: form.password }))
    // TODO: API call + redirect
  };

  const handleGoogle = () => {
window.location.href = "/api/auth/google";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await handleSignup();
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      mode="signup"
      title="Create your account"
      subtitle="Join Libaz and unlock member-only deals and rewards."
      onGoogle={handleGoogle}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Field
          icon={Icon.user}
          label="Full name"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          placeholder="Jane Doe"
          autoComplete="name"
          error={errors.name}
        />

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
          icon={Icon.phone}
          type="tel"
          label="Phone (optional)"
          name="contact"
          value={form.contact}
          onChange={handleChange}
          placeholder="+91 98765 43210"
          autoComplete="tel"
          error={errors.phone}
        />

        <Field
          icon={Icon.lock}
          type={showPassword ? "text" : "password"}
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="At least 6 characters"
          autoComplete="new-password"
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

        <div className="pt-1">
          <label className="flex cursor-pointer items-start gap-2 text-sm text-neutral-600">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-900"
            />
            <span>
              I agree to Libaz's{" "}
              <a href="/terms" className="font-medium text-neutral-900 underline-offset-4 hover:underline">
                Terms
              </a>{" "}
              and{" "}
              <a href="/privacy" className="font-medium text-neutral-900 underline-offset-4 hover:underline">
                Privacy Policy
              </a>
            </span>
          </label>
          {errors.terms && <p className="mt-1.5 text-xs text-rose-500">{errors.terms}</p>}
        </div>

        <SubmitButton loading={loading}>Create account</SubmitButton>
      </form>
    </AuthLayout>
  );
}
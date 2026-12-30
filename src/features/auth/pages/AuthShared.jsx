/* ------------------------------------------------------------------
   Libaz — shared auth UI (icons, Field, BrandPanel, AuthLayout)
   Used by Login.jsx and Signup.jsx
------------------------------------------------------------------- */

export const Icon = {
  mail: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m3.5 7 8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  lock: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <rect x="4" y="10" width="16" height="10" rx="3" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" strokeLinecap="round" />
    </svg>
  ),
  user: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" strokeLinecap="round" />
    </svg>
  ),
  phone: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <rect x="7" y="2.5" width="10" height="19" rx="3" />
      <path d="M11 18.5h2" strokeLinecap="round" />
    </svg>
  ),
  eye: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  eyeOff: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <path d="M3 3l18 18M10.6 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.5 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.8-1.2" strokeLinecap="round" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" strokeLinecap="round" />
    </svg>
  ),
  bag: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M5 8h14l-1 12H6L5 8Z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  ),
  google: (
    <svg className="h-5 w-5" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.4Z" />
      <path fill="#34A853" d="M12 24c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.500-2-6.400-4.700H1.800v3A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.600 14.700a7.200 7.200 0 0 1 0-4.600v-3H1.800a12 12 0 0 0 0 10.600l3.800-3Z" />
      <path fill="#EA4335" d="M12 4.800c1.700 0 3.200.6 4.400 1.700l3.300-3.300A12 12 0 0 0 1.800 7.100l3.800 3C6.500 6.800 9 4.800 12 4.800Z" />
    </svg>
  ),
};

/* ---------- Input field ---------- */
export function Field({ icon, type = "text", label, name, value, onChange, placeholder, autoComplete, error, right }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-neutral-700">
        {label}
      </label>
      <div className="group relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors group-focus-within:text-neutral-900">
          {icon}
        </span>
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`w-full rounded-xl border bg-neutral-50/60 py-3 pl-11 pr-11 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition
            focus:bg-white focus:ring-4
            ${
              error
                ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                : "border-neutral-200 focus:border-neutral-900 focus:ring-neutral-900/5"
            }`}
        />
        {right && <div className="absolute right-3 top-1/2 -translate-y-1/2">{right}</div>}
      </div>
      {error && <p className="mt-1.5 text-xs text-rose-500">{error}</p>}
    </div>
  );
}

/* ---------- Submit button ---------- */
export function SubmitButton({ loading, children }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 py-3.5 text-sm font-semibold text-white shadow-lg shadow-neutral-950/10 transition hover:bg-neutral-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {loading ? (
        <>
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" />
            <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          Please wait…
        </>
      ) : (
        <>
          {children}
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </>
      )}
    </button>
  );
}

/* ---------- Left brand panel (retail look) ---------- */
// To use your own product photos, set `image` to a path/URL (e.g. "/images/fashion.jpg").
// Leave it empty and a soft colour tile with an icon is shown instead.
const CATEGORIES = [
  { name: "Fashion", note: "New arrivals", bg: "bg-[#efd3c2]", image: "", icon: "shirt" },
  { name: "Footwear", note: "Fresh kicks", bg: "bg-[#d5dfcf]", image: "", icon: "shoe" },
  { name: "Accessories", note: "Finishing touches", bg: "bg-[#e8dcc3]", image: "", icon: "watch" },
  { name: "Home & Living", note: "Cosy picks", bg: "bg-[#d3dde6]", image: "", icon: "home" },
];

function CategoryIcon({ type }) {
  const common = {
    className: "h-14 w-14",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.3",
    viewBox: "0 0 24 24",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  if (type === "shirt")
    return (
      <svg {...common}>
        <path d="M8.5 3 3 6l2 4 2-1v11h10V9l2 1 2-4-5.5-3a3.5 3.5 0 0 1-7 0Z" />
      </svg>
    );
  if (type === "shoe")
    return (
      <svg {...common}>
        <path d="M3 17v-3c0-1 .6-1.7 1.5-1.9L8 11l2 2c2 1.2 5 1.2 8 3.2 1.700 1 3 1 3 2.800H3Z" />
        <path d="M3 17h18M10 13l1-2m2 3 1-2" />
      </svg>
    );
  if (type === "watch")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 10v2l1.5 1M9 7.5 9.5 3h5l.5 4.5M9 16.5 9.5 21h5l.5-4.5" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M3 11.5 12 4l9 7.5M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </svg>
  );
}

function TrustItem({ children, label, sub }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-neutral-800 shadow-sm">
        {children}
      </span>
      <div>
        <p className="text-sm font-semibold text-neutral-900">{label}</p>
        <p className="text-xs text-neutral-500">{sub}</p>
      </div>
    </div>
  );
}

function BrandPanel() {
  const svg = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.7",
    viewBox: "0 0 24 24",
    className: "h-5 w-5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <div className="relative hidden overflow-hidden bg-[#f6efe6] lg:flex lg:w-1/2">
      {/* soft decorative circles */}
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#ecd9c4]" />
      <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#ead3c3]/70" />

      <div className="relative z-10 flex w-full flex-col justify-between gap-8 p-10 xl:p-14">
        {/* logo */}
        <div className="flex items-center gap-2.5 text-neutral-900">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-neutral-900 text-white">{Icon.bag}</span>
          <span className="font-serif text-2xl font-semibold tracking-tight">Libaz</span>
        </div>

        {/* headline */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c2410c]/20 bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#c2410c]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c2410c]" />
            Season sale · Up to 40% off
          </span>
          <h2 className="mt-5 max-w-lg font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-900 xl:text-5xl">
            Everything you love,
            <span className="block italic text-[#c2410c]">delivered to your door.</span>
          </h2>
          <p className="mt-4 max-w-md text-base text-neutral-600">
            Thousands of styles from the brands you trust. Sign in to save your wishlist and get member-only prices.
          </p>
        </div>

        {/* category tiles */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            {CATEGORIES.map((c) => (
              <a
                key={c.name}
                href="#"
                className={`group relative flex h-32 flex-col justify-end overflow-hidden rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-lg ${c.bg}`}
              >
                {c.image ? (
                  <>
                    <img
                      src={c.image}
                      alt={c.name}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </>
                ) : (
                  <span className="absolute right-3 top-3 text-neutral-800/25 transition group-hover:scale-110 group-hover:text-neutral-800/35">
                    <CategoryIcon type={c.icon} />
                  </span>
                )}
                <p className={`relative text-base font-semibold ${c.image ? "text-white" : "text-neutral-900"}`}>{c.name}</p>
                <p className={`relative text-xs ${c.image ? "text-white/80" : "text-neutral-600"}`}>{c.note}</p>
              </a>
            ))}
          </div>

          {/* discount sticker */}
          <div className="absolute -right-3 -top-5 grid h-20 w-20 rotate-12 place-items-center rounded-full bg-[#c2410c] text-center text-white shadow-lg ring-4 ring-[#f6efe6]">
            <div className="leading-none">
              <p className="text-[10px] font-semibold uppercase tracking-wider">Flat</p>
              <p className="text-xl font-bold">40%</p>
              <p className="text-[10px] font-semibold uppercase tracking-wider">Off</p>
            </div>
          </div>
        </div>

        {/* trust row */}
        <div className="grid grid-cols-3 gap-4 border-t border-neutral-900/10 pt-6">
          <TrustItem label="Free delivery" sub="On orders over $50">
            <svg {...svg}>
              <path d="M2 6h11v10H2zM13 9h4l3 3v4h-7" />
              <circle cx="6.5" cy="17.5" r="1.8" />
              <circle cx="16.5" cy="17.5" r="1.8" />
            </svg>
          </TrustItem>
          <TrustItem label="Easy returns" sub="7-day hassle-free">
            <svg {...svg}>
              <path d="M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4" />
            </svg>
          </TrustItem>
          <TrustItem label="Secure pay" sub="100% protected">
            <svg {...svg}>
              <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </TrustItem>
        </div>
      </div>
    </div>
  );
}

/* ---------- Page layout (brand panel + toggle + Google + divider + footer link) ----------
   mode: "login" | "signup"
   Routes are plain <a href>. If you use react-router, swap them for <Link to="...">.
--------------------------------------------------------------------------------------- */
export function AuthLayout({ mode, title, subtitle, onGoogle, children }) {
  const isLogin = mode === "login";

  return (
    <div className="flex min-h-screen bg-white font-sans antialiased">
      <BrandPanel />

      <div className="flex w-full flex-col lg:w-1/2">
        <div className="flex items-center gap-2.5 px-6 pt-6 lg:hidden">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-neutral-950 text-white">{Icon.bag}</span>
          <span className="text-xl font-semibold tracking-tight text-neutral-950">Libaz</span>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-12">
          <div className="w-full max-w-md">
            {/* toggle (links between the two pages) */}
            <div className="relative mb-8 grid grid-cols-2 rounded-full bg-neutral-100 p-1">
              <span
                className={`absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm ${
                  isLogin ? "left-1" : "left-[calc(50%+2px)]"
                }`}
              />
              <a
                href="/login"
                className={`relative z-10 rounded-full py-2.5 text-center text-sm font-medium transition-colors ${
                  isLogin ? "text-neutral-950" : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                Log in
              </a>
              <a
                href="/signup"
                className={`relative z-10 rounded-full py-2.5 text-center text-sm font-medium transition-colors ${
                  !isLogin ? "text-neutral-950" : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                Sign up
              </a>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-neutral-950">{title}</h1>
            <p className="mt-2 text-sm text-neutral-500">{subtitle}</p>

            {/* Google */}
            <button
              type="button"
              onClick={onGoogle}
              className="mt-8 flex w-full items-center justify-center gap-2.5 rounded-xl border border-neutral-200 bg-white py-3 text-sm font-medium text-neutral-800 transition hover:border-neutral-300 hover:bg-neutral-50 active:scale-[0.98]"
            >
              {Icon.google} Continue with Google
            </button>

            <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-wider text-neutral-400">
              <span className="h-px flex-1 bg-neutral-200" />
              or continue with email
              <span className="h-px flex-1 bg-neutral-200" />
            </div>

            {children}

            <p className="mt-8 text-center text-sm text-neutral-500">
              {isLogin ? "New to Libaz?" : "Already have an account?"}{" "}
              <a
                href={isLogin ? "/signup" : "/login"}
                className="font-semibold text-neutral-950 underline-offset-4 hover:underline"
              >
                {isLogin ? "Create an account" : "Log in"}
              </a>
            </p>
          </div>
        </div>

        <p className="px-6 pb-6 text-center text-xs text-neutral-400">
          © {new Date().getFullYear()} Libaz. All rights reserved.
        </p>
      </div>
    </div>
  );
}
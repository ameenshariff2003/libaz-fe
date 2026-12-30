import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProduct } from "../hook/useProduct.js";
import ImageSlider from "../components/ImageSlider.jsx";


const CREATE_PATH = "/product/seller/create"; // match your router
const priceOf = (p) => Number(p.price?.amount ?? p.priceAmount ?? p.price ?? 0);
const imagesOf = (p) => (p.images ?? []).map((i) => (typeof i === "string" ? i : i.url));
const rupees = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

export default function GetSellerProducts() {
  const { handelGetSellerProduct } = useProduct();
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [active, setActive] = useState(0);

  const load = async () => {
    setStatus("loading");
    try {
      setProducts((await handelGetSellerProduct()) ?? []);
      setStatus("ready");
    } catch (err) {
      console.error(err.response?.data ?? err);
      setStatus("error");
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visible = products.filter((p) => (p.title ?? "").toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="min-h-screen bg-neutral-100 px-4 py-6 text-black">
      <div className="mx-auto max-w-3xl">
        <header className="mb-4 flex items-center justify-between">
          <span className="text-xl font-semibold tracking-tight">Libaz</span>
          <nav className="flex rounded-full bg-neutral-200 p-1 text-sm">
            <Link to={CREATE_PATH} className="rounded-full px-4 py-1.5 text-neutral-600 hover:text-black">Create</Link>
            <span className="rounded-full bg-white px-4 py-1.5 shadow-sm">Products</span>
          </nav>
        </header>

        <main className="rounded-3xl bg-white p-5 shadow-sm">
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your products" aria-label="Search your products"
            className="mb-5 w-full rounded-full border border-transparent bg-neutral-100 px-5 py-3 text-sm outline-none focus:border-neutral-300 focus:bg-white focus:shadow-md" />

          {status === "loading" && (
            <div aria-label="Loading" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[0, 1, 2, 3].map((i) => <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-neutral-100" />)}
            </div>
          )}
          {status === "error" && (
            <p className="py-12 text-center text-sm">Could not load products. <button onClick={load} className="underline">Try again</button></p>
          )}
          {status === "ready" && !visible.length && (
            <p className="py-12 text-center text-sm text-neutral-500">{products.length ? "No matching product" : "No products yet"}</p>
          )}
          {status === "ready" && (
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {visible.map((p) => (
                <li key={p._id ?? p.id}>
  <ImageSlider
    images={imagesOf(p)}
    alt={p.title}
    onOpen={() => { setSelected(p); setActive(0); }}
  />
  <span className="mt-2 block truncate text-sm">{p.title}</span>
  <span className="block text-sm font-semibold">{rupees(priceOf(p))}</span>
</li>
              ))}
            </ul>
          )}
        </main>
      </div>

      {selected && (
        <div onClick={() => setSelected(null)} onKeyDown={(e) => e.key === "Escape" && setSelected(null)}
          className="fixed inset-0 z-10 flex items-end justify-center bg-black/40 sm:items-center sm:p-4">
          <div role="dialog" aria-modal="true" aria-label={selected.title} onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl">
            <img src={imagesOf(selected)[active]} alt={selected.title} className="aspect-square w-full rounded-2xl bg-neutral-100 object-contain" />
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {imagesOf(selected).map((url, i) => (
                <button key={url} onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`}
                  className={`shrink-0 rounded-xl border-2 ${i === active ? "border-black" : "border-transparent"}`}>
                  <img src={url} alt="" className="h-12 w-12 rounded-lg object-cover" />
                </button>
              ))}
            </div>
            <h2 className="mt-4 font-medium">{selected.title}</h2>
            <p className="font-semibold">{rupees(priceOf(selected))}</p>
            <p className="mt-2 whitespace-pre-line text-sm text-neutral-600">{selected.description}</p>
            <button autoFocus onClick={() => setSelected(null)} className="mt-5 w-full rounded-full border border-neutral-300 py-2.5 text-sm hover:bg-neutral-100">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useProduct } from "../hook/useProduct.js";

const LIST_PATH = "/product/seller"; // match your router
const MAX_IMAGES = 7;
const EMPTY = { title: "", description: "", price: "" };
const inputClass =
  "peer w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-1 focus:ring-black";
const labelClass =
  "pointer-events-none absolute -top-2 left-3 bg-white px-1 text-xs text-neutral-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-xs peer-focus:text-black";

export default function CreateProduct() {
  const { handelCreateProduct } = useProduct();
  const [form, setForm] = useState(EMPTY);
  const [images, setImages] = useState([]);
  const [toast, setToast] = useState("");
  const [saving, setSaving] = useState(false);
  const imagesRef = useRef(images);
  imagesRef.current = images;

  useEffect(() => () => imagesRef.current.forEach((i) => URL.revokeObjectURL(i.url)), []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const update = (e) => {
    const { name, value } = e.target;
    if (name === "price" && !/^\d*(\.\d{0,2})?$/.test(value)) return;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const addFiles = (list) => {
    if (saving) return;
    const files = Array.from(list).filter((f) => f.type.startsWith("image/"));
    const room = MAX_IMAGES - images.length;
    if (files.length > room) setToast(`You can add up to ${MAX_IMAGES} images`);
    const next = files.slice(0, room).map((file) => ({ file, url: URL.createObjectURL(file) }));
    setImages((prev) => [...prev, ...next]);
  };

  const remove = (url) => {
    URL.revokeObjectURL(url);
    setImages((prev) => prev.filter((i) => i.url !== url));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim() || !(Number(form.price) > 0) || !images.length) {
      setToast("Fill every field and add at least one image");
      return;
    }
    const data = new FormData();
    data.append("title", form.title.trim());
    data.append("description", form.description.trim());
    data.append("priceAmount", form.price);
    data.append("priceCurrency", "INR");
    images.forEach((i) => data.append("images", i.file)); // multer field name

    setSaving(true);
    try {
      await handelCreateProduct(data);
      images.forEach((i) => URL.revokeObjectURL(i.url));
      setImages([]);
      setForm(EMPTY);
      setToast("Product published");
    } catch (err) {
      console.error(err.response?.data ?? err);
      const body = err.response?.data;
      setToast(body?.message || body?.errors?.[0]?.msg || err.message || "Could not publish");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 px-4 py-6 text-black">
      <div className="mx-auto max-w-2xl">
        <header className="mb-4 flex items-center justify-between">
          <span className="text-xl font-semibold tracking-tight">Libaz</span>
          <nav className="flex rounded-full bg-neutral-200 p-1 text-sm">
            <span className="rounded-full bg-white px-4 py-1.5 shadow-sm">Create</span>
            <Link to={LIST_PATH} className="rounded-full px-4 py-1.5 text-neutral-600 hover:text-black">Products</Link>
          </nav>
        </header>

        <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-5 shadow-sm sm:p-7">
          <h1 className="mb-6 text-lg font-medium">Add a product</h1>
          <fieldset disabled={saving} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">
              <label className="relative block">
                <input name="title" value={form.title} onChange={update} placeholder=" " className={inputClass} />
                <span className={labelClass}>Title</span>
              </label>
              <label className="relative block">
                <input name="price" inputMode="decimal" value={form.price} onChange={update} placeholder=" " className={inputClass} />
                <span className={labelClass}>Price in ₹ (INR)</span>
              </label>
            </div>

            <label className="relative block">
              <textarea name="description" rows={3} value={form.description} onChange={update} placeholder=" " className={`${inputClass} resize-none`} />
              <span className={labelClass}>Description</span>
            </label>

            <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
              <p className="mb-2 text-sm text-neutral-600">Images ({images.length}/{MAX_IMAGES})</p>
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, index) => (
                  <div key={img.url} className="relative">
                    <img src={img.url} alt={`Upload ${index + 1}`} className="aspect-square w-full rounded-2xl object-cover" />
                    {index === 0 && <span className="absolute left-1.5 top-1.5 rounded-full bg-white px-2 py-0.5 text-[10px]">Cover</span>}
                    <button type="button" onClick={() => remove(img.url)} className="absolute inset-x-1.5 bottom-1.5 rounded-full bg-black/75 py-1 text-[11px] text-white">Remove</button>
                  </div>
                ))}
                {images.length < MAX_IMAGES && (
                  <label className="flex aspect-square cursor-pointer items-center justify-center rounded-2xl border border-dashed border-neutral-400 text-center text-xs hover:bg-neutral-50 focus-within:border-black">
                    Add images
                    <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
                  </label>
                )}
              </div>
            </div>
          </fieldset>

          <div className="mt-6 flex justify-end">
            <button disabled={saving} className="w-full rounded-full bg-black px-7 py-3 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50 sm:w-auto">
              {saving ? "Publishing..." : "Publish product"}
            </button>
          </div>
        </form>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-5 left-1/2 w-max max-w-[90vw] -translate-x-1/2 rounded-full bg-neutral-900 px-5 py-3 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
import { useMemo, useState } from "react";
import {
  Search, ShoppingCart, Pill, Phone, MapPin, Truck, ShieldCheck,
  FileUp, Stethoscope, Sparkles, X, Plus, Minus,
  Mail,
} from "lucide-react";

const categories = [
  { name: "Medicines", icon: Pill },
  { name: "Vitamins", icon: Sparkles },
  { name: "Devices", icon: Stethoscope },
  { name: "Medical supplies", icon: ShieldCheck },
];

// Set imageUrl to a public image URL or a path under public/, such as "/images/paracetamol.jpg".
const products = [
  { id: 1, name: "Dr. Morepen GlucoOne", note: "Blood glucose monitoring system (glucometer).", imageDescription: "Dr. Morepen GlucoOne blood glucose monitoring system (glucometer).", cat: "Devices", imageUrl: "https://res.cloudinary.com/j6kfl2rc/image/upload/v1796224626/WhatsApp_Image_2026-12-02_at_20.28.10.jpg" },
  { id: 2, name: "Secure+ Adult Underpads", note: "Absorbent protective disposable underpads.", imageDescription: "Secure+ absorbent protective disposable adult underpads.", cat: "Medical supplies", imageUrl: "https://res.cloudinary.com/j6kfl2rc/image/upload/v1796224608/WhatsApp_Image_2026-12-02_at_20.28.09.jpg" },
  { id: 3, name: "Tablet Paracetamol Pack", note: "A strip or sheet of oral medication tablets.", imageDescription: "A strip or sheet of oral paracetamol medication tablets.", cat: "Medicines", imageUrl: "https://res.cloudinary.com/j6kfl2rc/image/upload/v1796224680/WhatsApp_Image_2026-12-02_at_20.28.12.jpg" },
  { id: 4, name: "Compressor Nebulizer", note: "Respiratory therapy device with mask and tubing.", imageDescription: "Compressor nebulizer respiratory therapy device with mask and tubing.", cat: "Devices", imageUrl: "https://res.cloudinary.com/j6kfl2rc/image/upload/v1796224600/WhatsApp_Image_2026-12-02_at_20.28.13.jpg" },
  { id: 5, name: "Ketocip Shampoo", note: "Ketoconazole 2% anti-dandruff shampoo bottle and box.", imageDescription: "Ketocip ketoconazole 2% anti-dandruff shampoo bottle and box.", cat: "Medicines", imageUrl: "https://res.cloudinary.com/j6kfl2rc/image/upload/v1796224590/WhatsApp_Image_2026-12-02_at_20.28.15.jpg" },
  { id: 6, name: "Exam Nitrile Gloves", note: "Box of disposable nitrile examination gloves.", imageDescription: "Box of disposable nitrile examination gloves.", cat: "Medical supplies", imageUrl: "https://res.cloudinary.com/j6kfl2rc/image/upload/v1796225072/copy_of_whatsapp_image_2026-12-02_at_202816.jpg" },
  { id: 7, name: "Adult Underpads", note: "Absorbent protective disposable underpads.", imageDescription: "Absorbent protective disposable adult underpads.", cat: "Medical supplies", imageUrl: "https://res.cloudinary.com/j6kfl2rc/image/upload/v1796224562/WhatsApp_Image_2026-12-02_at_20.28.17.jpg" },
  { id: 8, name: "Calciquick D3", note: "Vitamin D3 supplement boxes or bottles.", imageDescription: "Calciquick D3 vitamin D3 supplement boxes or bottles.", cat: "Vitamins", imageUrl: "https://m.media-amazon.com/images/I/51IrqqGqJCL._SX679_AIweblab1392912,T1_PIbundle-4,TopRight,0,0_AA679SH20_.jpg" },
];

function ProductImage({ product }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!product.imageUrl || imageFailed) {
    return <Pill size={44} />;
  }

  return (
    <img
      src={product.imageUrl}
      alt={product.imageDescription}
      loading="lazy"
      decoding="async"
      className="block max-h-full max-w-full object-contain"
      onError={() => setImageFailed(true)}
    />
  );
}

const storePhone = "+917065446823";
const storeAddress = "Block A, 4/16 Shiv Shakti Apartment, Noida Sector 71, 201307";
const directionsUrl = "https://maps.app.goo.gl/HNzD9MgGXBb68SYR6";
const rupee = (n) => "₹" + n.toLocaleString("en-IN");

export default function App() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(null);

  const shown = useMemo(
    () => products.filter((p) =>
      (cat === "All" || p.cat === cat) &&
      p.name.toLowerCase().includes(query.toLowerCase())),
    [query, cat]
  );

  const change = (id, d) =>
    setCart((c) => {
      const q = (c[id] || 0) + d;
      const next = { ...c };
      if (q <= 0) delete next[id]; else next[id] = q;
      return next;
    });

  const items = products.filter((p) => cart[p.id]);
  const count = items.reduce((s, p) => s + cart[p.id], 0);
  const subtotal = items.length > 0 && items.some((p) => p.price === undefined)
    ? null
    : items.reduce((s, p) => s + cart[p.id] * p.price, 0);
  const delivery = subtotal === null ? null : subtotal === 0 || subtotal >= 999 ? 0 : 40;

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      {/* Top strip */}
      <div className="bg-emerald-900 text-emerald-50 text-sm">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <span className="flex items-center gap-2"><Truck size={16} /> Free delivery on orders above ₹999</span>
          <a href={`tel:${storePhone}`} className="flex items-center gap-2 hover:text-white"><Phone size={16} /> Call Maa Laxmi Medicos: +91 70654 46823</a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <a href="#top" className="flex items-center gap-2 text-xl font-bold text-emerald-800">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-700 text-white"><Pill size={20} /></span>
            Maa Laxmi Medicos 
          </a>
          <div className="relative ml-4 hidden flex-1 md:block">
            <Search className="absolute left-3 top-2.5 text-stone-400" size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicines, vitamins, devices"
              className="w-full rounded-full border border-stone-300 bg-stone-50 py-2 pl-10 pr-4 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
            />
          </div>
          <nav className="ml-auto hidden gap-6 text-sm font-medium lg:flex">
            <a href="#shop" className="hover:text-emerald-700">Shop</a>
            <a href="#services" className="hover:text-emerald-700">Services</a>
            <a href="#delivery" className="hover:text-emerald-700">Delivery</a>
            <a href="#contact" className="hover:text-emerald-700">Visit us</a>
          </nav>
          <button
            onClick={() => setOpen(true)}
            className="relative ml-auto rounded-full bg-emerald-700 p-2.5 text-white hover:bg-emerald-800 lg:ml-0"
            aria-label="Open cart"
          >
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-amber-500 text-xs font-bold text-white">{count}</span>
            )}
          </button>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="bg-gradient-to-br from-emerald-50 via-stone-50 to-amber-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="motion-enter">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm text-emerald-800 shadow-sm">
              <ShieldCheck size={16} /> Pharmacy · Sector 71, Noida
            </p>
            <h1 className="text-4xl font-bold leading-tight text-stone-900 md:text-5xl">
              Your neighbourhood pharmacy for everyday health and care.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-stone-600">
              Find pharmacy essentials, clinical instruments, medical equipment, and medical and surgical supplies at Maa Laxmi Medicos in Sector 71, Noida.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#shop" className="rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800">Shop medicines</a>
              <a href="#services" className="rounded-full border border-emerald-700 px-6 py-3 font-semibold text-emerald-800 hover:bg-emerald-50">Explore our services</a>
            </div>
            <a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 underline underline-offset-4">
              <MapPin size={16} /> Get directions
            </a>
          </div>
          <div className="relative mx-auto w-full max-w-md motion-float">
            <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-stone-200">
              <p className="mb-4 font-semibold">Care and supplies, close to home</p>
              {[
                ["Clinical instruments", "Tools for clinical care and monitoring"],
                ["Medical equipment", "Ask us about equipment availability"],
                ["Medical & surgical supplies", "Call to check the range in stock"],
              ].map(([a, b]) => (
                <div key={a} className="mb-3 flex items-center gap-3 rounded-xl bg-stone-50 p-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-700"><Pill size={18} /></span>
                  <div><p className="font-medium">{a}</p><p className="text-sm text-stone-500">{b}</p></div>
                </div>
              ))}
              <p className="mt-4 flex items-center gap-2 text-sm text-stone-500"><MapPin size={16} /> Block A, Shiv Shakti Apartment, Sector 71</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories + products */}
      <section id="shop" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Shop by category</h2>
        <p className="mt-2 text-stone-600">Sample online catalogue. Call us to confirm current stock and prices.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {categories.map(({ name, icon: Icon }, index) => (
            <button
              key={name}
              onClick={() => setCat(cat === name ? "All" : name)}
              style={{ animationDelay: `${index * 70}ms` }}
              className={`motion-enter flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm font-medium transition-transform duration-200 hover:-translate-y-1 ${
                cat === name ? "border-emerald-700 bg-emerald-700 text-white" : "border-stone-200 bg-white hover:border-emerald-500"
              }`}
            >
              <Icon size={24} /> {name}
            </button>
          ))}
        </div>

        <div className="relative mt-8 md:hidden">
          <Search className="absolute left-3 top-2.5 text-stone-400" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="w-full rounded-full border border-stone-300 py-2 pl-10 pr-4 outline-none focus:border-emerald-600"
          />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p, index) => (
            <article
              key={p.id}
              style={{ animationDelay: `${index * 80}ms` }}
              className="motion-enter flex flex-col rounded-2xl border border-stone-200 bg-white p-4 transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex h-32 w-full items-center justify-center overflow-hidden rounded-xl bg-emerald-50 p-2 text-emerald-700">
                <ProductImage product={p} />
              </div>
              {p.rx && <span className="mb-1 w-fit rounded bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-700">Prescription needed</span>}
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-stone-500">{p.note}</p>
              <div className="mt-auto flex items-center justify-between pt-4">
                <span className="text-sm font-bold text-emerald-800">Call for price</span>
                {cart[p.id] ? (
                  <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-1">
                    <button onClick={() => change(p.id, -1)} className="p-1.5" aria-label="Remove one"><Minus size={14} /></button>
                    <span className="w-5 text-center text-sm font-semibold">{cart[p.id]}</span>
                    <button onClick={() => change(p.id, 1)} className="p-1.5" aria-label="Add one"><Plus size={14} /></button>
                  </div>
                ) : (
                  <button onClick={() => change(p.id, 1)} className="rounded-full bg-emerald-700 px-4 py-1.5 text-sm font-semibold text-white hover:bg-emerald-800">Add</button>
                )}
              </div>
            </article>
          ))}
          {shown.length === 0 && (
            <p className="col-span-full rounded-xl bg-white p-8 text-center text-stone-500">
              Nothing matches your search. Try a different name or clear the category filter.
            </p>
          )}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-emerald-900 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold">More than a pharmacy</h2>
            <p className="mt-3 text-emerald-100">Visit us for pharmacy products, clinical instruments and medical equipment, plus medical and surgical supplies. Contact us to confirm product availability.</p>
          </div>
          <div className="rounded-2xl border border-emerald-700 bg-emerald-800/60 p-8 text-center">
            <FileUp className="mx-auto" size={32} />
            <p className="mt-3 font-semibold">Need to share a prescription?</p>
            <p className="mt-1 text-sm text-emerald-200">Online prescription uploads are temporarily unavailable.</p>
            <button
              type="button"
              onClick={() => setNotice({
                title: "Prescription uploads are temporarily unavailable",
                message: "Please call Maa Laxmi Medicos or visit us in Sector 71, Noida for prescription assistance.",
              })}
              className="mt-5 rounded-full bg-white px-5 py-2.5 font-semibold text-emerald-900 hover:bg-emerald-50"
            >
              Prescription assistance
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">What we offer</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            [Stethoscope, "Clinical instruments", "Clinical instruments and medical equipment for healthcare needs. Call to check availability."],
            [ShieldCheck, "Medical & surgical supplies", "Ask us about medical and surgical supplies and current product availability."],
            [Truck, "Local delivery", "Free delivery on orders above ₹999. Contact us to confirm delivery coverage, timing, and charges."],
          ].map(([Icon, h, t], index) => (
            <div key={h} style={{ animationDelay: `${index * 100}ms` }} className="motion-enter rounded-2xl bg-white p-6 ring-1 ring-stone-200 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <Icon className="text-emerald-700" size={28} />
              <h3 className="mt-4 text-lg font-semibold">{h}</h3>
              <p className="mt-2 text-stone-600">{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery and directions */}
      <section id="delivery" className="bg-amber-50/70">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold">Visit us in Sector 71, Noida</h2>
            <p className="mt-2 text-stone-600">Call to confirm delivery availability, timing, and charges for your area.</p>
          </div>
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800">Get directions</a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-stone-900 text-stone-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 text-lg font-bold text-white"><Pill size={20} /> Maa Laxmi Medicos</p>
            <p className="mt-3 text-sm">Pharmacy, clinical instruments, medical equipment, and medical and surgical supplies in Sector 71, Noida.</p>
          </div>
          <div className="space-y-2 text-sm">
            <a href={directionsUrl} target="_blank" rel="noreferrer" className="flex gap-2 hover:text-white"><MapPin size={16} className="mt-0.5 shrink-0" /> {storeAddress}</a>
            <a href={`tel:${storePhone}`} className="flex gap-2 hover:text-white"><Phone size={16} className="mt-0.5 shrink-0" /> +91 70654 46823</a>
            <p className="flex gap-2"><Truck size={16} className="mt-0.5 shrink-0" /> Free local delivery above ₹999; call to confirm coverage and timing.</p>
          </div>
          <form onSubmit={(e) => {
            e.preventDefault();
            setNotice({
              title: "Newsletter sign-up is temporarily unavailable",
              message: "Please check back later for health tips and offers from Maa Laxmi Medicos.",
            });
          }} className="text-sm">
            <p className="mb-2 font-semibold text-white">Get health tips and offers</p>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail size={16} className="absolute left-3 top-3 text-stone-400" />
                <input type="email" required placeholder="Your email" className="w-full rounded-lg bg-stone-800 py-2.5 pl-9 pr-3 outline-none focus:ring-2 focus:ring-emerald-500" />
              </div>
              <button className="rounded-lg bg-emerald-600 px-4 font-semibold text-white hover:bg-emerald-500">Subscribe</button>
            </div>
          </form>
        </div>
        <p className="border-t border-stone-800 py-4 text-center text-xs text-stone-500">© 2026 Maa Laxmi Medicos. Online ordering and prescription uploads are currently under maintenance; call or visit us to confirm availability.</p>
      </footer>

      {/* Cart drawer */}
      {open && (
        <div className="motion-fade fixed inset-0 z-40 flex justify-end bg-black/40" onClick={() => setOpen(false)}>
          <aside className="motion-slide-in flex h-full w-full max-w-sm flex-col bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b p-4">
              <h2 className="text-lg font-bold">Your cart ({count})</h2>
              <button onClick={() => setOpen(false)} aria-label="Close cart"><X /></button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {items.length === 0 && <p className="text-stone-500">Your cart is empty. Add a product to get started.</p>}
              {items.map((p) => (
                <div key={p.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-sm text-stone-500">Price on request</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => change(p.id, -1)} className="rounded-full border p-1" aria-label="Remove one"><Minus size={14} /></button>
                    <span className="w-4 text-center">{cart[p.id]}</span>
                    <button onClick={() => change(p.id, 1)} className="rounded-full border p-1" aria-label="Add one"><Plus size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t p-4 text-sm">
              <p className="flex justify-between"><span>Subtotal</span><span>{subtotal === null ? "Confirm with store" : rupee(subtotal)}</span></p>
              <p className="flex justify-between"><span>Delivery</span><span>{delivery === null ? "Confirm with store" : delivery ? rupee(delivery) : "Free"}</span></p>
              <p className="flex justify-between text-base font-bold"><span>Total</span><span>{subtotal === null ? "Confirm with store" : rupee(subtotal + delivery)}</span></p>
              <button
                disabled={!items.length}
                onClick={() => setNotice({
                  title: "Online checkout is temporarily unavailable",
                  message: "Your cart is only a sample. Please call Maa Laxmi Medicos to confirm product availability, pricing, and delivery.",
                })}
                className="mt-2 w-full rounded-full bg-emerald-700 py-3 font-semibold text-white hover:bg-emerald-800 disabled:bg-stone-300"
              >
                Checkout unavailable
              </button>
            </div>
          </aside>
        </div>
      )}
      {notice && (
        <div
          className="motion-fade fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
          onClick={() => setNotice(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-title"
            className="motion-enter w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="notice-title" className="text-xl font-bold text-stone-900">{notice.title}</h2>
              <button type="button" onClick={() => setNotice(null)} aria-label="Close notice" className="rounded-full p-1 text-stone-500 hover:bg-stone-100">
                <X size={20} />
              </button>
            </div>
            <p className="mt-3 text-stone-600">{notice.message}</p>
            <a href={`tel:${storePhone}`} className="mt-5 inline-flex rounded-full bg-emerald-700 px-5 py-2.5 font-semibold text-white hover:bg-emerald-800">
              Call +91 70654 46823
            </a>
          </section>
        </div>
      )}
    </div>
  );
}

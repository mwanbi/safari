import React, { useState, useEffect, useRef, useMemo, useCallback, Fragment } from 'react';
const PRODUCTS = [
  { id: 1, name: "Nairobi Roast AA Coffee (1kg)", category: "Beverages", price: 1850, stock: 24, badge: "Best Seller" },
  { id: 2, name: "Maasai Handwoven Laptop Sleeve", category: "Accessories", price: 3200, stock: 15, badge: "Artisan" },
  { id: 3, name: "Solar Power Bank 20,000mAh", category: "Electronics", price: 4500, stock: 19, badge: "Eco" },
  { id: 4, name: "Kericho Gold Loose Leaf Tea Box", category: "Beverages", price: 950, stock: 40, badge: "Popular" },
  { id: 5, name: "Smart POS Bluetooth Receipt Printer", category: "Business", price: 8900, stock: 8, badge: "SME Pro" },
  { id: 6, name: "Ergonomic Bamboo Desk Stand", category: "Workspace", price: 2750, stock: 12, badge: "New" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([{ ...PRODUCTS[0], qty: 1 }]);
  const [phone, setPhone] = useState("0712345678");
  const [checkoutState, setCheckoutState] = useState("idle");
  const [mpesaRef, setMpesaRef] = useState("");

  const filtered = useMemo(() => PRODUCTS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchQ = p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  }), [query, category]);

  const totalKes = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  const addToCart = (prod) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === prod.id);
      if (found) return prev.map((i) => i.id === prod.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...prod, qty: 1 }];
    });
  };

  const handleStkPush = (e) => {
    e.preventDefault();
    if (totalKes <= 0 || !/^0[17]\d{8}$/.test(phone.trim())) return;
    setCheckoutState("sending");
    setTimeout(() => {
      setMpesaRef("S" + Math.random().toString(36).substring(2, 10).toUpperCase());
      setCheckoutState("paid");
      setCart([]);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">SokoPay Kenya Storefront</h1>
          <p className="text-xs text-amber-400">Instant Lipa Na M-Pesa Express Checkout</p>
        </div>
        <div className="flex items-center gap-3">
          <input aria-label="Search products" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="rounded-xl bg-slate-50 border border-slate-300 px-3.5 py-2 text-xs text-slate-900" />
          <span className="px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-emerald-300 text-xs font-bold">Cart: KES {totalKes.toLocaleString()}</span>
        </div>
      </header>
      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-4">
          <div className="flex flex-wrap gap-2">
            {["All", "Beverages", "Accessories", "Electronics", "Business", "Workspace"].map((c) => (
              <button aria-label={"Filter " + c} key={c} onClick={() => setCategory(c)} className={"px-3 py-1.5 rounded-lg text-xs font-semibold " + (category === c ? "bg-amber-500 text-slate-950" : "bg-slate-50 text-slate-600 border border-slate-200")}>{c}</button>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {filtered.map((p) => (
              <div key={p.id} className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-500/15 text-sky-300">{p.badge}</span>
                  <h2 className="text-base font-bold text-slate-900">{p.name}</h2>
                  <p className="text-xs text-slate-500">{p.category} • {p.stock} in stock</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="text-sm font-extrabold text-amber-400">KES {p.price.toLocaleString()}</span>
                  <button aria-label={"Add " + p.name} onClick={() => addToCart(p)} className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-900 text-xs font-semibold">Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        </section>
        <aside className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-4 h-fit">
          <h2 className="text-base font-bold text-slate-900">M-Pesa Express Checkout</h2>
          {cart.length === 0 ? <p className="text-xs text-slate-500">Your cart is empty. Add items to pay via STK Push.</p> : (
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-xs text-slate-600 border-b border-slate-200 pb-2">
                  <span>{item.name} × {item.qty}</span>
                  <span className="font-semibold">KES {(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
          <div className="flex justify-between text-sm font-bold text-slate-900 pt-1"><span>Total Payable</span><span>KES {totalKes.toLocaleString()}</span></div>
          {checkoutState === "paid" && <div className="p-3 rounded-xl bg-emerald-950/70 border border-amber-500/40 text-xs text-emerald-200">✓ Payment Confirmed! M-Pesa Ref: <strong>{mpesaRef}</strong></div>}
          <form onSubmit={handleStkPush} className="space-y-3">
            <input aria-label="Safaricom Phone Number" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0712345678" className="w-full rounded-xl bg-slate-50 border border-slate-300 px-3 py-2 text-xs text-slate-900" />
            <button aria-label="Pay via M-Pesa" type="submit" disabled={totalKes <= 0 || checkoutState === "sending"} className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs">{checkoutState === "sending" ? "Sending STK Prompt..." : "Pay KES " + totalKes.toLocaleString() + " via M-Pesa"}</button>
          </form>
        </aside>
      </main>
      <footer className="border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-500">SokoPay Kenya • Powered by Web Copilot Studio</footer>
    </div>
  );
}
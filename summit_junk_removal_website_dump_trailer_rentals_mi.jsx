import React from "react";
// Summit Junk Removal — Single‑file React landing page
// Notes:
// - Tailwind classes only (no external CSS needed)
// - Replace PHONE, EMAIL, and AREAS with your info
// - All copy tailored to dump trailers (concrete‑safe), drop‑off only

export default function SummitSite() {
  const phone = "(XXX) XXX-XXXX"; // ← Replace
  const phoneHref = "tel:+1XXXXXXXXXX"; // ← Replace with digits
  const email = "info@summitjunkremoval.com"; // ← Replace
  const serviceAreas = [
    "Metro Detroit", "Warren", "Sterling Heights", "Troy", "Madison Heights",
    "Royal Oak", "Shelby Twp", "Clinton Twp", "Fraser", "Oak Park"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800">
      {/* SEO JSON-LD (safe to keep inline) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Summit Junk Removal",
            slogan: "Your Junk, Our Job.",
            description:
              "Concrete-safe dump trailer rentals in Michigan. Driveway-friendly, drop-off only. Upfront pricing and fast delivery.",
            areaServed: serviceAreas,
            telephone: phone,
            email,
            url: "https://example.com",
            sameAs: [],
            address: {
              "@type": "PostalAddress",
              addressLocality: "Metro Detroit",
              addressRegion: "MI",
              addressCountry: "US",
            },
            openingHours: "Mo-Sa 08:00-18:00",
            priceRange: "$$",
          }),
        }}
      />

      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold">S</span>
            <div>
              <p className="font-semibold leading-tight">Summit Junk Removal</p>
              <p className="text-xs text-slate-500 leading-tight">“Your Junk, Our Job.”</p>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#how" className="hover:text-emerald-700">How It Works</a>
            <a href="#pricing" className="hover:text-emerald-700">Pricing</a>
            <a href="#sizes" className="hover:text-emerald-700">Sizes</a>
            <a href="#areas" className="hover:text-emerald-700">Service Area</a>
            <a href="#faq" className="hover:text-emerald-700">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={phoneHref} className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-emerald-600 text-white font-medium shadow hover:shadow-md">
              Call {phone}
            </a>
            <a href="#book" className="px-4 py-2 rounded-xl border border-emerald-600 text-emerald-700 font-medium hover:bg-emerald-50">Book Online</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto px-4 pb-10 pt-16 md:pt-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-slate-900">
                Concrete‑Safe <span className="text-emerald-700">Dump Trailer</span> Rentals in Michigan
              </h1>
              <p className="mt-4 text-slate-600 md:text-lg">
                Driveway‑friendly, drop‑off only. You load it—<span className="font-semibold">we haul it away</span>.
                Upfront pricing, fast delivery, and zero property damage.
              </p>
              <ul className="mt-6 grid sm:grid-cols-3 gap-3 text-sm">
                {[
                  "Concrete‑safe • Driveway‑friendly",
                  "Same‑/Next‑Day Delivery",
                  "Upfront, Flat‑Rate Pricing",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2 rounded-lg bg-white border border-slate-200 p-2 shadow-sm">
                    <CheckIcon className="h-4 w-4 text-emerald-600" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href="#book" className="px-5 py-3 rounded-xl bg-emerald-600 text-white font-semibold shadow hover:shadow-md">Get a Quote</a>
                <a href={phoneHref} className="px-5 py-3 rounded-xl border border-slate-300 font-semibold hover:bg-white">Call {phone}</a>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl bg-white border border-slate-200 shadow-lg p-5">
                <img
                  alt="Dump trailer driveway safe"
                  src="https://images.unsplash.com/photo-1603484477859-abe6a73f936b?q=80&w=1600&auto=format&fit=crop"
                  className="rounded-xl object-cover h-64 w-full"
                />
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  {[
                    {label: "14 yd Dump Trailer", value: "Great for cleanouts"},
                    {label: "Drop‑Off Only", value: "You load it"},
                    {label: "Concrete Safe", value: "Driveway friendly"},
                  ].map((b) => (
                    <div key={b.label} className="rounded-lg bg-emerald-50 text-emerald-700 p-2 border border-emerald-100">
                      <p className="font-semibold">{b.label}</p>
                      <p className="opacity-80">{b.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">How It Works</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "We Deliver",
                desc: "We drop a concrete‑safe dump trailer in your driveway or jobsite.",
                icon: <TruckIcon className="h-6 w-6 text-emerald-700" />, 
              },
              {
                title: "You Load",
                desc: "Fill at your pace. No labor fees — you keep control and save.",
                icon: <BoxIcon className="h-6 w-6 text-emerald-700" />,
              },
              {
                title: "We Haul",
                desc: "When you’re done, we pick up and dispose responsibly.",
                icon: <RecycleIcon className="h-6 w-6 text-emerald-700" />,
              },
            ].map((s) => (
              <div key={s.title} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  {s.icon}
                  <h3 className="font-semibold text-lg">{s.title}</h3>
                </div>
                <p className="mt-3 text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-2xl md:text-3xl font-bold">Simple Pricing</h2>
            <p className="text-sm text-slate-500">No hidden fees. Upfront and driveway‑friendly.</p>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {/* 14 yd featured */}
            <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-6 shadow-sm">
              <p className="inline-block text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-full px-2 py-1">Most Popular</p>
              <h3 className="mt-3 text-xl font-bold">14 Yard Dump Trailer</h3>
              <p className="mt-1 text-3xl font-extrabold tracking-tight">Starting at $399</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>5 days included</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>1.5–2 tons included</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Same/next‑day delivery</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>20‑mile radius included</li>
              </ul>
              <a href="#book" className="mt-5 inline-flex px-4 py-2 rounded-xl bg-emerald-600 text-white font-semibold shadow hover:shadow-md">Get This Rate</a>
              <p className="mt-3 text-xs text-slate-500">+$25/day after 5 days • $60/ton over • $3–$5/mi beyond 20 mi</p>
            </div>

            {/* Smaller job */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold">Smaller Cleanouts</h3>
              <p className="mt-1 text-3xl font-extrabold tracking-tight">From $299</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>1–3 day projects</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Great for garages & basements</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Driveway‑friendly</li>
              </ul>
              <a href="#book" className="mt-5 inline-flex px-4 py-2 rounded-xl border border-slate-300 font-semibold hover:bg-slate-50">Request Quote</a>
            </div>

            {/* Contractor */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold">Contractor Rates</h3>
              <p className="mt-1 text-3xl font-extrabold tracking-tight">Custom</p>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Multi‑week & repeat jobs</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Roofing, demo, remodel</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Flexible scheduling</li>
              </ul>
              <a href="#book" className="mt-5 inline-flex px-4 py-2 rounded-xl border border-slate-300 font-semibold hover:bg-slate-50">Get Contractor Pricing</a>
            </div>
          </div>
        </div>
      </section>

      {/* Sizes */}
      <section id="sizes" className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">What Fits In a 14 Yard Trailer?</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6 text-sm">
            {[
              {title: "Home Cleanouts", items: ["Garage & basement clutter", "Furniture & appliances", "Estate cleanups"]},
              {title: "Renovations", items: ["Drywall, flooring, trim", "Cabinets & fixtures", "Small demo debris"]},
              {title: "Outdoor", items: ["Yard waste & brush", "Shed cleanouts", "Deck boards & fencing"]},
            ].map((c) => (
              <div key={c.title} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                <h3 className="font-semibold text-lg">{c.title}</h3>
                <ul className="mt-3 space-y-1 text-slate-600 list-disc list-inside">
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">Restricted items may include tires, liquids/paints, hazardous waste, large concrete loads, and appliances with refrigerant. Ask for details.</p>
        </div>
      </section>

      {/* Service area */}
      <section id="areas" className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">Service Area</h2>
          <p className="mt-2 text-slate-600">Proudly serving Michigan communities in and around Metro Detroit.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {serviceAreas.map((a) => (
              <span key={a} className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-sm">{a}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Booking / Contact */}
      <section id="book" className="py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8 items-start">
            <div className="md:col-span-3">
              <h2 className="text-2xl md:text-3xl font-bold">Get a Fast Quote</h2>
              <p className="mt-2 text-slate-600">Tell us your project details and preferred dates. We’ll confirm the best rate.</p>
              <form className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Full Name"/>
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Phone"/>
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600 sm:col-span-2" placeholder="Email"/>
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600 sm:col-span-2" placeholder="Service Address / City"/>
                <select className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600">
                  <option>14 Yard Dump Trailer</option>
                  <option>Smaller Cleanout (custom)</option>
                  <option>Contractor / Multi-week</option>
                </select>
                <input className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600" placeholder="Preferred Drop-Off Date"/>
                <textarea className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-600 sm:col-span-2" rows={4} placeholder="Tell us about your junk (materials, volume, any special notes)"></textarea>
                <button type="button" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 text-white font-semibold px-5 py-3 shadow hover:shadow-md">
                  Submit Request
                </button>
              </form>
              <p className="mt-3 text-xs text-slate-500">Submitting this form does not book your trailer. We’ll confirm availability and pricing by phone or email.</p>
            </div>
            <aside className="md:col-span-2 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h3 className="font-semibold text-lg">Contact</h3>
              <div className="mt-3 space-y-2 text-sm">
                <p className="flex items-center gap-2"><PhoneIcon className="h-4 w-4 text-emerald-700"/><a href={phoneHref} className="hover:underline">{phone}</a></p>
                <p className="flex items-center gap-2"><MailIcon className="h-4 w-4 text-emerald-700"/><a href={`mailto:${email}`} className="hover:underline">{email}</a></p>
              </div>
              <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-800">
                <p className="font-semibold">Driveway‑Friendly, Concrete‑Safe</p>
                <p>Our dump trailers protect surfaces better than traditional roll‑offs.</p>
              </div>
              <ul className="mt-5 text-sm space-y-2">
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Drop‑off only — you load it</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Transparent, flat‑rate pricing</li>
                <li className="flex items-center gap-2"><CheckIcon className="h-4 w-4 text-emerald-600"/>Fast pickup when you’re done</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold">Frequently Asked Questions</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {[
              {
                q: "Do you load the junk for me?",
                a: "No. We’re a drop‑off service. You load the trailer, and we haul it away.",
              },
              {
                q: "Will the trailer damage my driveway?",
                a: "Our dump trailers are concrete‑safe and driveway‑friendly. We take care when placing and picking up.",
              },
              {
                q: "What’s included in the price?",
                a: "Base days, a weight allowance, delivery within our radius, and pickup. Overages apply for extra days, miles, or weight.",
              },
              {
                q: "How soon can you deliver?",
                a: "Often same‑ or next‑day. Call us to check availability.",
              },
            ].map((f) => (
              <details key={f.q} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="mt-2 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-10 pb-14 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <p className="font-semibold">Summit Junk Removal</p>
            <p className="text-sm text-slate-600">“Your Junk, Our Job.”</p>
            <p className="mt-3 text-sm text-slate-500">Driveway‑friendly dump trailer rentals across Metro Detroit.</p>
          </div>
          <div>
            <p className="font-semibold">Quick Links</p>
            <ul className="mt-3 text-sm space-y-2">
              <li><a href="#pricing" className="hover:underline">Pricing</a></li>
              <li><a href="#sizes" className="hover:underline">Sizes</a></li>
              <li><a href="#areas" className="hover:underline">Service Area</a></li>
              <li><a href="#faq" className="hover:underline">FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Contact</p>
            <ul className="mt-3 text-sm space-y-2">
              <li><a href={phoneHref} className="hover:underline">{phone}</a></li>
              <li><a href={`mailto:${email}`} className="hover:underline">{email}</a></li>
            </ul>
            <p className="mt-4 text-xs text-slate-400">© {new Date().getFullYear()} Summit Junk Removal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Inline SVG icons (no external deps) ---
function CheckIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
function TruckIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 17h9a2 2 0 0 0 2-2v-3h-4l-3-4H10v9Z" />
      <path d="M7 17h1V7H3v8a2 2 0 0 0 2 2h2Z" />
      <circle cx="7.5" cy="19.5" r="1.5" />
      <circle cx="17.5" cy="19.5" r="1.5" />
    </svg>
  );
}
function BoxIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 16V8a2 2 0 0 0-1-1.73L13 2.27a2 2 0 0 0-2 0L4 6.27A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.73Z" />
      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
    </svg>
  );
}
function RecycleIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 21 2 12l3-5 5 3" />
      <path d="m22 12-5-9-4 3 2 5" />
      <path d="M8 22h8l3-5-5-3" />
    </svg>
  );
}
function PhoneIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 4.1 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.6a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.47-1.22a2 2 0 0 1 2.11-.45c.83.3 1.7.51 2.6.63A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
function MailIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}

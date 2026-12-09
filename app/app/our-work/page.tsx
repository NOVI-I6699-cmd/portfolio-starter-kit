import Link from 'next/link';

export const metadata = {
  title: "Our Work — Novi LLC Ghana | Shopify + Klaviyo Portfolio",
  description: "Our Work by Novi LLC Ghana — Shopify Partner + Klaviyo Partner. Shopify Leak-Detection, Klaviyo flows, and Shopify store builds. Accra, Ghana — Founder: Floran Dieudonnie.",
};

export default function OurWork() {
  return (
    <div className="bg-white">
      {/* HEADER - SAME AS HOMEPAGE */}
      <header className="text-white sticky top-0 z-50 shadow-sm" style={{backgroundColor: '#0A2A7A'}}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <img src="/novi-logo.jpg" alt="Novi LLC Ghana" className="h-11 w-11 rounded-full object-cover border-2 border-white shadow-sm" />
            <div className="flex flex-col leading-none">
              <div className="text-[11px] tracking-wide font-semibold" style={{color: 'rgba(255,255,255,0.9)'}}>Shopify Partner + Klaviyo Partner | Inbox Radar + Klaviyo + AI Agents</div>
              <div className="text-[11px] mt-0.5" style={{color: 'rgba(255,255,255,0.5)'}}>Accra, Ghana - Remote Worldwide - EST Hours | Founder: Floran Dieudonnie</div>
            </div>
          </Link>
          <a href="mailto:info@novi-llc.com" className="bg-white px-5 py-2.5 rounded-lg text-sm font-bold shadow" style={{color: '#0A2A7A'}}>Book a Call</a>
        </div>
      </header>

      {/* TITLE + BACK */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <Link href="/" className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 border inline-flex items-center gap-2" style={{color: '#0A2A7A'}}>
          ← Back to Homepage
        </Link>
        <h1 className="mt-5 text-[36px] md:text-[44px] font-semibold leading-[1.05] tracking-[-0.02em] max-w-[560px]" style={{color: '#0A2A7A', fontFamily: 'serif'}}>
          Our Work
        </h1>
        <p className="mt-4 text-[17px] md:text-[18px] leading-7 max-w-[640px]" style={{color: '#5A5A5A'}}>
          Proof, not promises. What we build and fix for $5k+ to $100k+/mo Shopify stores.
        </p>
        <p className="mt-3 text-sm font-semibold" style={{color: '#0A2A7A'}}>By Novi LLC Ghana — Shopify Partner + Klaviyo Partner</p>
        <div className="mt-6 flex items-center gap-4 text-xs opacity-60" style={{color: '#0A2A7A'}}><div>Accra to US Brands</div><div>EST Hours</div><div>Shopify + Klaviyo</div></div>
      </section>

      {/* PROJECTS - SAME CARD STYLE AS YOUR CASE STUDIES */}
      <section className="bg-slate-50 border-y py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-5">

            {/* PROJECT 1 */}
            <div className="block bg-white rounded-2xl border p-6">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>PROJECT 01 — SHOPIFY BUILD</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>Novi LLC Ghana — Agency Website</div>
              <p className="mt-2 text-sm leading-6" style={{color: '#5A5A5A'}}>Designed and built Novi LLC Ghana from scratch. Fast loading on Mobile and Desktop, clear offer for Shopify Leak-Detection. Built to convert visitors to customers after audit calls.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" style={{color: '#0A2A7A'}}>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Shopify Partner</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Next.js / Vercel</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Mobile-First</span>
              </div>
              <a href="/" className="mt-4 inline-block text-sm font-bold underline" style={{color: '#0A2A7A'}}>View Live Site →</a>
            </div>

            {/* PROJECT 2 */}
            <div className="block bg-white rounded-2xl border p-6">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>PROJECT 02 — SHOPIFY LEAK AUDIT / CRO</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>Shopify Leak Audit — $5k+ Store</div>
              <p className="mt-2 text-sm leading-6" style={{color: '#5A5A5A'}}>Full Inbox Radar audit in 24h — homepage, product page, checkout, mobile speed. Found leaks in abandoned checkout, slow product images, and weak product descriptions. Fixed in 14 days.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" style={{color: '#0A2A7A'}}>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Inbox Radar</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">CRO / UX</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">23% Leak Recovery</span>
              </div>
            </div>

            {/* PROJECT 3 */}
            <div className="block bg-white rounded-2xl border p-6">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>PROJECT 03 — KLAVIYO RETENTION</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>Klaviyo Retention Setup — Shopify Store</div>
              <p className="mt-2 text-sm leading-6" style={{color: '#5A5A5A'}}>Set up Welcome Flow, Abandoned Cart Flow, Post-Purchase Flow + Campaigns. Fixed deliverability — Spam to Inbox in 72h. Recovered lost sales from abandoned carts and increased repeat purchases.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" style={{color: '#0A2A7A'}}>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Klaviyo Partner</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Flows + Campaigns</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Spam → Inbox in 72h</span>
              </div>
            </div>

          </div>

          {/* CTA - SAME BLUE AS HOMEPAGE */}
          <div className="mt-8 bg-[#0A2A7A] rounded-2xl border border-[#0A2A7A] p-6 text-white">
            <div className="text-xs uppercase tracking-widest font-semibold text-white/60">NEXT STEP</div>
            <div className="mt-2 text-xl font-bold text-white">Want this for your store?</div>
            <div className="mt-1 text-sm text-white/70">We map your leaks in 24 hours. Mockup First. Then we talk about price.</div>
            <a href="mailto:info@novi-llc.com" className="mt-4 inline-block bg-white px-5 py-2.5 rounded-lg text-sm font-bold shadow" style={{color: '#0A2A7A'}}>Book a Call — info@novi-llc.com</a>
          </div>
        </div>
      </section>

      {/* FOOTER - SIMPLE, SAME BLUE */}
      <footer className="text-white py-10" style={{backgroundColor: '#0A2A7A'}}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-4 text-xs" style={{color: 'rgba(255,255,255,0.6)'}}>
          <div>© 2026 Novi LLC Ghana — Shopify Partner + Klaviyo Partner — Accra, Ghana — Founder: Floran Dieudonnie</div>
          <Link href="/" className="underline hover:text-white/80">← Back to Homepage</Link>
        </div>
      </footer>
    </div>
  )
}

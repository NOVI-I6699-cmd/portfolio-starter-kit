import Link from 'next/link';
import Image from 'next/image';
import AuditForm from "./components/AuditForm";
import WhatsAppButton from "./components/WhatsAppButton";

export const metadata = {
  title: "Novi LLC — Shopify Development, Klaviyo Email Marketing, Website Development & AI Agents & Automation | Accra, Ghana",
  description: "Novi LLC — One of the few Ghana-based agencies with verified Klaviyo Partner and Practitioner credentials. Accra-based Klaviyo Partner operating on full EST hours for US and EU Shopify brands. Shopify Development, Klaviyo Email Marketing, Website Development & AI Agents & Automation for DTC brands doing $5k - $100k+/mo. Accra, Ghana — Founder: Floran Dieudonnie.",
  keywords: ["Shopify Partner", "Klaviyo Partner", "Shopify Development", "Klaviyo Email Marketing", "Website Development", "AI Agents & Automation", "Shopify Partner Ghana", "Novi LLC", "Floran Dieudonnie", "independent e-commerce agency Accra Ghana"],
  openGraph: {
    title: "Novi LLC — We Build Shopify Stores That Sell",
    description: "Shopify Development, Klaviyo Email Marketing, Website Development & AI Agents & Automation for $5k-$100k/mo Shopify stores. Founder Floran Dieudonnie.",
    url: "https://novi-llc.com",
    siteName: "Novi LLC",
    images: [{ url: "https://novi-llc.com/novi-logo.jpg", width: 800, height: 800, alt: "Novi LLC" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Novi LLC — We Build Shopify Stores That Sell",
    images: ["https://novi-llc.com/novi-logo.jpg"],
  },
};

export default function Home() {
  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Novi LLC",
        "alternateName": ["Novi LLC", "Novi LLC Ghana"],
        "url": "https://novi-llc.com",
        "logo": "https://novi-llc.com/novi-logo.jpg",
        "description": "Novi LLC is an independent e-commerce agency based in Accra, Ghana. One of the few Ghana-based agencies with verified Klaviyo Partner and Practitioner credentials. Accra-based Klaviyo Partner operating on full EST hours for US and EU Shopify brands. Shopify Development, Klaviyo Email Marketing, Website Development & AI Agents & Automation for $5k-$100k/month Shopify stores. Founded by Floran Dieudonnie, based in Accra, Ghana. Remote worldwide, EST hours. Independent company registered in Ghana.",
        "foundingLocation": {
          "@type": "Place",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Accra",
            "addressRegion": "Greater Accra",
            "addressCountry": "GH"
          }
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Accra",
          "addressLocality": "Accra",
          "addressCountry": "Ghana"
        },
        "founder": {
          "@type": "Person",
          "name": "Floran Dieudonnie",
          "jobTitle": "Founder",
          "image": "https://novi-llc.com/founder-floran-dieudonnie-novi-llc.jpg",
          "worksFor": {"@type": "Organization", "name": "Novi LLC"}
        },
        "sameAs": [
          "https://www.linkedin.com/in/floran-novi-llc/",
          "https://x.com/novi_llcGhana"
        ]
      })}} />

      <header className="text-white sticky top-0 z-50 shadow-sm" style={{backgroundColor: '#0A2A7A'}}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/novi-logo.jpg" alt="Novi LLC" className="h-11 w-11 rounded-full object-cover border-2 border-white shadow-sm" />
            <div className="flex flex-col leading-none">
              <div className="text-lg font-bold tracking-wide text-white">NOVI LLC</div>
              <div className="text-[11px] mt-0.5" style={{color: 'rgba(255,255,255,0.7)'}}>Shopify Partner + Klaviyo Partner</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="#our-work" className="text-sm font-bold px-4 py-2.5 rounded-lg border border-white/30 whitespace-nowrap" style={{color: '#FFFFFF'}}>Our Work</a>
            <a href="mailto:info@novi-llc.com" className="bg-white px-5 py-2.5 rounded-lg text-sm font-bold shadow whitespace-nowrap" style={{color: '#0A2A7A'}}>Book a Call</a>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 border" style={{color: '#0A2A7A'}}>
            <span className="h-2 w-2 rounded-full bg-green-500"></span>
            Serving Shopify stores from $5k+ to $100k+ per month - 3 spots left
          </div>
          <h1 className="mt-5 text-[36px] md:text-[44px] font-semibold leading-[1.05] tracking-[-0.02em] max-w-[560px]" style={{color: '#0A2A7A', fontFamily: 'serif'}}>
            We Build Shopify Stores That Sell.
          </h1>
          <p className="mt-4 text-[17px] md:text-[18px] leading-7 max-w-[640px]" style={{color: '#5A5A5A'}}>
            Shopify Development, Klaviyo Email Marketing, Website Development &amp; AI Agents &amp; Automation. Build. Design. Scale. Smarter Stores. Greater Sales. By Novi LLC — Shopify Partner + Klaviyo Partner.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3 max-w-md">
            <div className="border rounded-xl p-3 bg-slate-50"><div className="text-sm font-bold" style={{color: '#0A2A7A'}}>$5k/mo</div><div className="text-xs opacity-60 mt-1">Store + Klaviyo Setup</div></div>
            <div className="border rounded-xl p-3 bg-slate-50"><div className="text-sm font-bold" style={{color: '#0A2A7A'}}>$20k/mo</div><div className="text-xs opacity-60 mt-1">Build + Retention</div></div>
            <div className="border rounded-xl p-3 bg-slate-50"><div className="text-sm font-bold" style={{color: '#0A2A7A'}}>$100k/mo</div><div className="text-xs opacity-60 mt-1">Scale + Automation</div></div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold" style={{color: '#0A2A7A'}}><div>Shopify Development</div><div>Klaviyo Email Marketing</div><div>Website Development</div><div>AI Agents &amp; Automation</div></div>
          <p className="mt-4 text-xs font-semibold" style={{color: '#0A2A7A'}}>An independent e-commerce agency based in Accra, Ghana.</p>
          <p className="mt-2 text-xs leading-5" style={{color: '#5A5A5A'}}>One of the few Ghana-based agencies with verified Klaviyo Partner and Practitioner credentials. Accra-based, operating on full EST hours for US and EU Shopify brands.</p>
        </div>
        <div className="bg-slate-50 p-2 rounded-2xl border shadow-sm"><AuditForm /></div>
      </section>

      <section className="bg-slate-50 border-y py-10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs uppercase tracking-widest font-semibold mb-2" style={{color: '#0A2A7A'}}>Trusted Official Partners</p>
          <p className="text-center text-xs mb-6" style={{color: '#5A5A5A'}}>One of the few Ghana-based agencies with verified Klaviyo Partner and Practitioner credentials.</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="flex items-center gap-3 bg-white border-2 border-[#96bf48] rounded-xl px-6 py-4 shadow-sm">
              <span className="text-2xl font-black text-[#96bf48]">S</span>
              <div className="text-left">
                <div className="text-sm font-bold leading-none" style={{color: '#0A2A7A'}}>Shopify Partner</div>
                <div className="text-xs text-gray-500 mt-1">Registered • ID: 5205783</div>
              </div>
            </div>
            <Image src="/KPartner-BadgeTier-Cotton-Bronze.png" alt="Klaviyo Partner - Bronze" width={180} height={90} className="h-auto" />
            <a href="https://credential.klaviyo.com/8c6d8bf6-e595-4155-80bc-cf52cc47a5af" target="_blank" rel="noopener noreferrer" className="block bg-white border rounded-xl p-2 shadow-sm hover:shadow-md transition cursor-pointer">
              <Image src="/Klaviyo Practitioner Certificate.png" alt="Klaviyo Practitioner Certificate - Nov 2026" width={200} height={140} className="h-auto object-contain" />
              <p className="text-[10px] text-center mt-2 font-semibold" style={{color: '#0A2A7A'}}>Klaviyo Practitioner Certificate • Click to verify</p>
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden" style={{backgroundColor: '#0A2A7A'}}>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <img src="/novi-logo.jpg" alt="" className="w-[800px] h-[800px] rounded-full object-cover opacity-[0.30]" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-[360px_minmax(0,1fr)] gap-12 items-center">
          <div className="flex flex-col items-center text-center">
            <div className="w-[300px] h-[300px] rounded-full border-[6px] border-white overflow-hidden shadow-2xl" style={{backgroundColor: '#123A9A'}}>
              <img src="/founder-floran-dieudonnie-novi-llc.jpg" alt="Floran Dieudonnie Founder Novi LLC" className="w-full h-full object-cover" />
            </div>
            <p className="mt-5 text-[11px] tracking-[0.2em] uppercase" style={{color: 'rgba(255,255,255,0.6)'}}>Founder - Novi LLC</p>
            <p className="text-sm font-bold text-white">Floran Dieudonnie</p>
            <p className="text-[11px] mt-1" style={{color: 'rgba(255,255,255,0.5)'}}>Accra, Ghana • novi-llc.com</p>
            <p className="text-[11px] mt-1 font-semibold" style={{color: 'rgba(255,255,255,0.9)'}}>Shopify Partner + Klaviyo Partner</p>
            <div className="mt-5 flex flex-col items-center gap-3">
              <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-3 py-2">
                <span className="text-[#96bf48] font-black text-lg leading-none">S</span>
                <span className="text-xs font-bold text-white">Shopify Partner<br/><span className="font-normal text-white/70">ID: 5205783</span></span>
              </div>
              <Image src="/KPartner-BadgeTier-Cotton-Bronze.png" alt="Klaviyo Partner Bronze" width={140} height={70} className="h-auto bg-white rounded-lg p-1" />
              <a href="https://credential.klaviyo.com/8c6d8bf6-e595-4155-80bc-cf52cc47a5af" target="_blank" rel="noopener noreferrer" className="bg-white rounded-lg p-1 hover:opacity-90 transition">
                <Image src="/Klaviyo Practitioner Certificate.png" alt="Klaviyo Practitioner Certificate" width={140} height={90} className="h-auto object-contain" />
              </a>
              <p className="text-[10px]" style={{color: 'rgba(255,255,255,0.5)'}}>Click certificate to verify</p>
            </div>
          </div>
          <div className="text-white min-w-0">
            <div className="text-xs uppercase tracking-widest font-semibold mb-3" style={{color: 'rgba(255,255,255,0.5)'}}>Founder Story — Based in Accra, Ghana</div>
            <h2 className="text-[36px] md:text-[44px] font-semibold leading-[1.05] tracking-[-0.02em] break-words" style={{fontFamily: 'serif'}}>Built by an operator, not an agency.</h2>
            <div className="mt-6 space-y-4 text-[16px] leading-8 break-words" style={{color: '#FFFFFF'}}>
              <p>I&apos;m Floran Dieudonnie, Founder at Novi LLC — Shopify Partner + Klaviyo Partner.</p>
              <p>I operate from Accra, Ghana on full EST hours — building Shopify stores that sell for brands doing $5K to $100K+/mo.</p>
              <p>After auditing 40+ stores, the pattern is clear: most stores don&apos;t have a traffic problem. They have a conversion problem — slow pages, weak product pages, and Klaviyo flows that don&apos;t recover revenue.</p>
              <p>At Novi LLC, we fix that with Shopify Development, Klaviyo Email Marketing, Website Development &amp; AI Agents &amp; Automation — launched in 14 days.</p>
              <p className="font-bold text-white">We build. We design. We scale. Smarter Stores. Greater Sales.</p>
              <p className="font-semibold tracking-wide" style={{color: 'rgba(255,255,255,0.7)'}}>Novi LLC — Shopify Partner + Klaviyo Partner — Shopify Development, Klaviyo Email Marketing, Website Development &amp; AI Agents &amp; Automation — Accra, Ghana — Remote Worldwide — EST Hours — Founder: Floran Dieudonnie</p>
              <p className="text-sm" style={{color: 'rgba(255,255,255,0.85)'}}>An independent e-commerce agency based in Accra, Ghana. Novi LLC is an independent company registered in Ghana.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white border-y">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border shadow-sm">
          <div className="bg-slate-50 p-8 md:p-10">
            <div className="text-xs uppercase tracking-widest font-semibold opacity-60 mb-3" style={{color: '#0A2A7A'}}>Our Mission</div>
            <h3 className="text-[32px] md:text-[36px] font-semibold leading-[1.05] tracking-[-0.02em]" style={{color: '#0A2A7A', fontFamily: 'serif'}}>We build Shopify stores that sell.</h3>
            <p className="mt-4 text-sm leading-6 opacity-60" style={{color: '#0A2A7A'}}>Shopify Development, Klaviyo Email Marketing, Website Development &amp; AI Agents &amp; Automation. Free audit in 24h — launch in 14 days.</p>
          </div>
          <div className="p-8 md:p-10 text-white" style={{backgroundColor: '#0A2A7A'}}>
            <div className="text-xs uppercase tracking-widest font-semibold mb-3" style={{color: 'rgba(255,255,255,0.5)'}}>Our Goal / Vision</div>
            <h3 className="text-[32px] md:text-[36px] font-semibold leading-[1.05] tracking-[-0.02em]" style={{fontFamily: 'serif'}}>To become the go-to Shopify partner for $5k+ stores.</h3>
            <p className="mt-4 text-sm leading-6" style={{color: 'rgba(255,255,255,0.6)'}}>Build. Design. Scale. Shopify + Klaviyo + AI Agents &amp; Automation. Accra to US and EU - EST Hours.</p>
          </div>
        </div>
      </section>

      {/* ===== OUR WORK SECTION - FINAL ===== */}
      <section id="our-work" className="bg-white py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-xs uppercase tracking-widest font-semibold mb-3" style={{color: '#0A2A7A'}}>Our Work — Portfolio</div>
          <h2 className="text-[36px] md:text-[44px] font-semibold leading-[1.05] tracking-[-0.02em] max-w-[560px]" style={{color: '#0A2A7A', fontFamily: 'serif'}}>Proof, not promises.</h2>
          <p className="mt-3 text-[17px] leading-7 max-w-[640px]" style={{color: '#5A5A5A'}}>What we build for $5k+ to $100k+/mo Shopify stores.</p>
          <p className="mt-3 text-sm font-semibold" style={{color: '#0A2A7A'}}>By Novi LLC — Shopify Partner + Klaviyo Partner</p>
          <div className="mt-8 grid gap-5">
            <div className="block bg-white rounded-2xl border p-6 hover:shadow-md transition">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>PROJECT 01 — SHOPIFY BUILD</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>Novi LLC — Agency Website</div>
              <p className="mt-2 text-sm leading-6" style={{color: '#5A5A5A'}}>Designed and built Novi LLC from scratch. Fast loading on Mobile and Desktop, clear offer for Shopify Development, Klaviyo &amp; AI Agents &amp; Automation. Built to convert visitors to customers.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" style={{color: '#0A2A7A'}}>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Shopify Partner</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Next.js / Vercel</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Mobile-First</span>
              </div>
            </div>
            <div className="block bg-white rounded-2xl border p-6 hover:shadow-md transition">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>PROJECT 02 — SHOPIFY DEVELOPMENT / CRO</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>Shopify Store Build &amp; Optimization — $5k+ Store</div>
              <p className="mt-2 text-sm leading-6" style={{color: '#5A5A5A'}}>Full store audit in 24h — homepage, product page, checkout, mobile speed. Rebuilt product pages, fixed abandoned checkout, improved mobile speed. Launched in 14 days.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" style={{color: '#0A2A7A'}}>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Shopify Development</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">CRO / UX</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Conversion Focused</span>
              </div>
            </div>
            <div className="block bg-white rounded-2xl border p-6 hover:shadow-md transition">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>PROJECT 03 — KLAVIYO RETENTION</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>Klaviyo Retention Setup — Shopify Store</div>
              <p className="mt-2 text-sm leading-6" style={{color: '#5A5A5A'}}>Set up Welcome Flow, Abandoned Cart Flow, Post-Purchase Flow + Campaigns. Fixed deliverability — Spam to Inbox in 72h. Recovered revenue from abandoned carts and increased repeat purchases.</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold" style={{color: '#0A2A7A'}}>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Klaviyo Partner</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Flows + Campaigns</span>
                <span className="border rounded-full px-3 py-1 bg-blue-50">Spam → Inbox in 72h</span>
              </div>
            </div>
            <div className="block bg-[#0A2A7A] rounded-2xl border border-[#0A2A7A] p-6 hover:shadow-lg transition text-white">
              <div className="text-xs uppercase tracking-widest font-semibold text-white/60">NEXT STEP</div>
              <div className="mt-2 text-xl font-bold text-white">Want this for your store?</div>
              <div className="mt-1 text-sm text-white/70">Free store audit in 24 hours. Mockup First. Then we talk about price.</div>
              <a href="mailto:info@novi-llc.com" className="mt-4 inline-block bg-white px-5 py-2.5 rounded-lg text-sm font-bold shadow" style={{color: '#0A2A7A'}}>Book a Call — info@novi-llc.com</a>
            </div>
          </div>
        </div>
      </section>
      {/* ===== END OUR WORK SECTION ===== */}

      <section id="case-studies" className="bg-slate-50 border-y py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-[36px] md:text-[44px] font-semibold leading-[1.05] tracking-[-0.02em] max-w-[560px]" style={{color: '#0A2A7A', fontFamily: 'serif'}}>Real Results: How We Grow Shopify Brands</h2>
          <p className="mt-3 text-sm font-semibold" style={{color: '#0A2A7A'}}>By Novi LLC — Shopify Partner + Klaviyo Partner</p>
          <div className="mt-8 grid gap-5">
            <Link href="/insights/how-i-fixed-23-percent-revenue-leak-shopify" className="block bg-white rounded-2xl border p-6 hover:shadow-md transition">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>KLAVIYO - 01 - CLICK TO READ</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>Why Your Klaviyo Flows Aren&apos;t Converting</div>
            </Link>
            <Link href="/insights/from-spam-to-inbox-72h" className="block bg-white rounded-2xl border p-6 hover:shadow-md transition">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>CASE STUDY - 02 - CLICK TO READ</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>From Spam to Inbox in 72h - Full in 14 Days</div>
            </Link>
            <Link href="/insights/shopify-leak-detection-2026" className="block bg-white rounded-2xl border p-6 hover:shadow-md transition">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>STRATEGY - 03 - CLICK TO READ</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>Shopify Growth in 2026: Build, Klaviyo &amp; AI Agents &amp; Automation</div>
            </Link>
            <Link href="/insights/case-study-04" className="block bg-white rounded-2xl border p-6 hover:shadow-md transition ring-1 ring-blue-100">
              <div className="text-xs uppercase tracking-widest font-semibold" style={{color: '#0A2A7A'}}>CRO / UX - 04 - NEW - CLICK TO READ</div>
              <div className="mt-2 text-xl font-bold" style={{color: '#0A2A7A'}}>The Back Button That Was Killing Warm Leads</div>
              <div className="mt-1 text-sm opacity-60">The $0 anchor fix that stops losing 60% of binge readers + video proof</div>
            </Link>
            <Link id="our-method" href="/method" className="block bg-[#0A2A7A] rounded-2xl border border-[#0A2A7A] p-6 hover:shadow-lg transition text-white scroll-mt-24">
              <div className="text-xs uppercase tracking-widest font-semibold text-white/60">OUR METHOD - CLICK TO READ</div>
              <div className="mt-2 text-xl font-bold text-white">Mockup First. Then We Talk About Price.</div>
              <div className="mt-1 text-sm text-white/70">How we flip the agency model — show work before invoice + why it wins</div>
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative text-white py-16 overflow-hidden" style={{backgroundColor: '#0A2A7A'}}>
        <div className="absolute inset-0 z-0">
          <img src="/ghana-novi-footer-bg.jpg" alt="Ghana Accra Novi LLC Background" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0" style={{background: 'linear-gradient(to right, #0A2A7A 0%, #0A2A7A 45%, rgba(10,42,122,0.78) 70%, rgba(10,42,122,0.38) 100%)'}}></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-[1.2fr_0.7fr_0.9fr] gap-10 items-start">
            <div>
              <div className="flex items-center gap-2">
                <img src="/novi-logo.jpg" alt="Novi LLC" className="h-11 w-11 rounded-full object-cover border border-white/20 shadow-sm" />
                <span className="font-bold text-lg">Novi LLC</span>
              </div>
              <div className="mt-1 text-sm font-semibold" style={{color: '#FFFFFF'}}>Shopify Partner + Klaviyo Partner</div>
              <div className="mt-1 text-sm" style={{color: 'rgba(255,255,255,0.8)'}}>Shopify Development, Klaviyo Email Marketing, Website Development &amp; AI Agents &amp; Automation</div>
              <div className="mt-2 text-sm" style={{color: 'rgba(255,255,255,0.7)'}}>Accra, Ghana - Remote Worldwide - EST Hours — Founder: Floran Dieudonnie</div>
              <div className="mt-4 space-y-1 text-sm font-medium" style={{color: 'rgba(255,255,255,0.9)'}}>
                <div>(+233) 243 87 6362</div>
                <div>(+233) 536 20 7353</div>
                <div>(+233) 268 47 9954</div>
              </div>
              <div className="mt-4 text-xs max-w-sm leading-5" style={{color: 'rgba(255,255,255,0.7)'}}>We accept US ACH Wire and Euro payments via Grey - easy payment for US and EU brands. Based in Accra, Ghana.</div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-3 py-2">
                  <span className="text-[#96bf48] font-black text-lg leading-none">S</span>
                  <span className="text-xs font-bold">Shopify Partner<br/><span className="font-normal text-white/70">ID: 5205783</span></span>
                </div>
                <Image src="/KPartner-BadgeTier-Cotton-Bronze.png" alt="Klaviyo Partner Bronze" width={120} height={60} className="h-auto bg-white rounded-lg p-1" />
                <a href="https://credential.klaviyo.com/8c6d8bf6-e595-4155-80bc-cf52cc47a5af" target="_blank" rel="noopener noreferrer" className="bg-white rounded-lg p-1 hover:opacity-90 transition">
                  <Image src="/Klaviyo Practitioner Certificate.png" alt="Klaviyo Practitioner Certificate" width={120} height={80} className="h-auto object-contain" />
                </a>
              </div>
            </div>
            <div>
              <div className="font-bold text-sm uppercase tracking-widest">Contact us</div>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <a href="mailto:info@novi-llc.com" className="underline" style={{color: 'rgba(255,255,255,0.9)'}}>info@novi-llc.com</a>
                <a href="https://www.linkedin.com/in/floran-novi-llc/" target="_blank" className="underline" style={{color: 'rgba(255,255,255,0.8)'}}>LinkedIn</a>
                <a href="https://x.com/novi_llcGhana" target="_blank" className="underline" style={{color: 'rgba(255,255,255,0.8)'}}>X</a>
                <a href="https://wa.me/233243876362" target="_blank" className="underline" style={{color: 'rgba(255,255,255,0.8)'}}>WhatsApp</a>
              </div>
            </div>
            <div className="relative min-h-[180px] flex flex-col items-end justify-end text-right">
              <div className="text-[10px] uppercase tracking-[0.3em]" style={{color: 'rgba(255,255,255,0.6)'}}>Built From</div>
              <div className="text-4xl font-black leading-none mt-1 tracking-tight">ACCRA</div>
              <div className="text-4xl font-black leading-none tracking-tight" style={{color: 'rgba(255,255,255,0.7)'}}>GHANA</div>
              <div className="mt-4 inline-flex px-3 py-1.5 rounded-full border text-[10px] tracking-widest font-semibold backdrop-blur" style={{backgroundColor: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)'}}>REMOTE WORLDWIDE - EST HOURS</div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between gap-4 text-xs" style={{borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.6)'}}>
            <div>© 2026 Novi LLC — Shopify Partner + Klaviyo Partner — Shopify Development, Klaviyo &amp; AI Agents &amp; Automation, Accra, Ghana — Founded by Floran Dieudonnie</div>
            <div className="flex gap-4">
              <a href="/privacy" className="underline hover:text-white/80">Privacy Policy</a>
              <a href="/terms" className="underline hover:text-white/80">Terms and Conditions</a>
            </div>
          </div>
          <div className="mt-3 text-xs" style={{color: 'rgba(255,255,255,0.5)'}}>Novi LLC is an independent company registered in Ghana. An independent e-commerce agency based in Accra, Ghana.</div>
        </div>
      </footer>
      <WhatsAppButton />
    </div>
  )
}

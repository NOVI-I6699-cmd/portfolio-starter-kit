import Link from "next/link";

export default function CaseStudy04() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/#case-studies" className="text-sm text-[#0A2A7A]/60 hover:text-[#0A2A7A] transition-colors">
          ← Back to Case Studies
        </Link>

        <div className="mt-10">
          <p className="text-xs tracking-[0.2em] font-bold opacity-50 leading-5 break-words" style={{color: '#0A2A7A'}}>CRO / UX — CASE STUDY 04 — Shopify Partner + Klaviyo Partner | Shopify Development, Klaviyo Email Marketing & AI Agents</p>

          {/* FINAL UNIFIED SERIF H1 - matches Case 01 $40k/mo fix */}
          <h1 className="font-serif text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[36px] md:leading-[1.1] font-bold mt-3 [text-wrap:balance] max-w-[20ch] md:max-w-[28ch]" style={{color: '#0A2A7A'}}>
            The Back Button That Was Killing Warm Leads
          </h1>

          <p className="mt-4 text-sm font-bold" style={{color: '#0A2A7A'}}>
            By Floran Dieudonnie - NOVI LLC
          </p>
          <p className="mt-1 text-sm font-bold" style={{color: '#0A2A7A'}}>
            Shopify Partner + Klaviyo Partner
          </p>
          <p className="mt-1 text-xs opacity-60 leading-5 break-words" style={{color: '#0A2A7A'}}>
            Shopify Development, Klaviyo Email Marketing, Website Development & AI Agents - 5 min read
          </p>
          <p className="text-lg mt-4 opacity-70 leading-7" style={{color: '#0A2A7A'}}>
            The $0 anchor fix that keeps 60% of binge readers reading.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          <div>
            <h2 className="font-serif text-xl font-bold" style={{color: '#0A2A7A'}}>Problem — The Scroll Reset</h2>
            <p className="mt-3 leading-7 text-[15px] opacity-80">
              At Novi LLC, we noticed a silent conversion killer. A visitor reads Case Study 01, clicks Back, and lands at the top of the homepage. To read Case Study 02, they must scroll all the way down to Insights again.
            </p>
            <p className="mt-3 leading-7 text-[15px] opacity-80">
              Data: 60%+ of warm binge-readers never scroll back. They bounce. We lost them not because content was bad, but because navigation was lazy. This same issue exists on 90% of Shopify stores we audit: Collection → Product → Back drops to top of Collection. Warm product comparison intent = gone.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold" style={{color: '#0A2A7A'}}>Diagnosis</h2>
            <div className="mt-3 bg-zinc-900 text-white rounded-xl p-4 text-sm font-mono leading-6">
              <div>Before: <span className="text-red-400">href="/"</span> → browser resets scroll to top</div>
              <div className="mt-2">After: <span className="text-green-400">href="/#case-studies" + id="case-studies"</span> → browser keeps user on Insights</div>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold" style={{color: '#0A2A7A'}}>The $0 Fix — 2 Minutes</h2>
            <ul className="mt-3 list-disc ml-5 text-[15px] leading-7 opacity-80">
              <li>Homepage Insights section: add <code>id="case-studies" className="scroll-mt-20"</code></li>
              <li>All case study pages: change Back link from <code>/</code> to <code>/#case-studies</code></li>
              <li>No JavaScript. Browser-native anchor. Works on Shopify, Next.js, any site.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-xl font-bold" style={{color: '#0A2A7A'}}>Result — Before / After Video</h2>
            <p className="mt-2 text-sm opacity-70">Novi LLC branding. Red = Before (jumps to top). Green = After (stays on Insights).</p>
            <div className="mt-5 w-full rounded-2xl overflow-hidden border bg-black aspect-video shadow-lg">
              <iframe
                src="https://www.youtube.com/embed/QlnEkkfvGu4"
                className="w-full h-full"
                style={{border: 0}}
                allowFullScreen
                title="Novi LLC - Before After Fix"
              />
            </div>
          </div>

          <div className="border-t pt-8">
            <h2 className="font-serif text-xl font-bold" style={{color: '#0A2A7A'}}>Why This Matters For Your Shopify Store</h2>
            <p className="mt-3 leading-7 text-[15px] opacity-80">
              You spend $$$ to bring someone to your site. They view 2-3 products. If Back = Top, you force them to re-find what they were comparing. Most won&apos;t. You just paid to lose your own traffic.
            </p>
            <p className="mt-3 leading-7 text-[15px] opacity-80 font-semibold" style={{color: '#0A2A7A'}}>
              At Novi LLC, Shopify Partner + Klaviyo Partner, we audit this as part of our Shopify Development, Klaviyo Email Marketing &amp; AI Agents service — store builds, Klaviyo flows, and AI Agents for support/WhatsApp + CRO in 24h. Launched in 14 days. Build. Design. Scale.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Link href="/#case-studies" className="inline-flex self-start border px-6 py-3 rounded-full text-sm font-semibold hover:bg-black hover:text-white transition" style={{borderColor: '#0A2A7A', color: '#0A2A7A'}}>
            ← Back to Case Studies Heading
          </Link>
        </div>
      </div>
    </div>
  );
}

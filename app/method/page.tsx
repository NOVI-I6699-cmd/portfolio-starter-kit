import Link from 'next/link'
export default function Page(){
  return (
    <main className="max-w-3xl mx-auto px-6 py-20 bg-white">
      <Link href="/#our-method" className="text-sm text-[#0A2A7A]/60 hover:text-[#0A2A7A]">← Back to Our Method</Link>
      <p className="mt-8 text-xs tracking-widest uppercase font-semibold text-[#0A2A7A]/60">OUR METHOD — Shopify Development, Klaviyo Email Marketing & AI Agents</p>

      <h1 className="font-serif mt-3 text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[36px] md:leading-[1.1] font-bold [text-wrap:balance] max-w-[20ch] md:max-w-[28ch] text-[#0A2A7A]">Mockup First. Then We Talk About Price.</h1>

      <p className="mt-4 text-sm font-bold text-[#0A2A7A]">By Floran Dieudonnie - NOVI LLC</p>
      <p className="mt-1 text-xs font-semibold text-[#0A2A7A]">Shopify Partner + Klaviyo Partner</p>
      <p className="mt-1 text-xs text-[#0A2A7A]/60">Shopify Development, Klaviyo Email Marketing, Website Development & AI Agents - 3 min read</p>
      <p className="mt-6 text-lg leading-relaxed text-[#0A2A7A]">We show a mockup of your new store before we send a quote. Most agencies think that&apos;s a mistake.</p>

      <div className="mt-10 space-y-10 text-[15.5px] leading-7">
        <div>
          <h2 className="font-serif text-xl font-bold text-[#0A2A7A]">The Usual Process</h2>
          <p className="mt-3 text-[#0A2A7A]">Discovery call, proposal, negotiation, advance, then design. The client pays before they&apos;ve seen a single screen of what their new store could look like.</p>
        </div>

        <div>
          <h2 className="font-serif text-xl font-bold text-[#0A2A7A]">Our Flipped Process — Growth First</h2>
          <p className="mt-3 text-[#0A2A7A]">After the first call we send a homepage mockup + growth plan built for your brand, usually in two or three days. Shopify build, Klaviyo flows, AI automation opportunity. Then we talk about price.</p>
          <div className="mt-4 border border-[#0A2A7A]/10 rounded-2xl p-6 bg-[#F8F9FF]">
            <p className="text-sm font-bold text-[#0A2A7A]">What you get in 48h — No charge</p>
            <div className="mt-3 space-y-1 text-sm text-[#0A2A7A]">
              <p>1 hero + 1 product section with your logo, colors, real product</p>
              <p>1 growth plan: Inbox placement score + Klaviyo flows + AI Agent opportunity (WhatsApp / Support)</p>
              <p>Figma screenshot, not full site — watermarked NOVI Concept</p>
              <p>If you love it, we talk scope and price to grow your store in 14 days.</p>
            </div>
          </div>
        </div>

       <div>
  <h2 className="font-serif text-xl font-bold text-[#0A2A7A]">What We Get In Return</h2>
  <ul className="mt-3 space-y-3 list-disc pl-5 text-[#0A2A7A]">
    <li className="font-bold text-[#0A2A7A]">Clients argue about the design and the growth plan, not the invoice.</li>
    <li className="font-bold text-[#0A2A7A]">Scope becomes obvious because they can see where their growth is coming from — store build, Klaviyo, or AI support.</li>
    <li className="font-bold text-[#0A2A7A]">Trust is built by the work, not by deck. Shopify + Klaviyo + AI Agents proof first.</li>
  </ul>
  <p className="mt-4 text-[#0A2A7A] font-medium">Yes, some people take the mockup and walk away. That&apos;s fine. A founder who&apos;s been burned by an agency before doesn&apos;t want another promise. They want proof that we can build a store that converts.</p>
</div>

        <div className="border border-[#0A2A7A]/10 rounded-2xl p-6 bg-white">
          <p className="text-sm font-bold text-[#0A2A7A]">The Design + Growth Plan Does The Selling</p>
          <p className="mt-2 text-sm text-[#0A2A7A]">This is why our Case Studies hit — Case 01 $40k to $49.2k/mo, Case 02 92% inbox in 72h, Case 04 $0 back-button fix, plus AI Agent recovery for night-time shoppers. We show, we don&apos;t tell.</p>
        </div>
      </div>

      <Link href="/#our-method" className="mt-12 inline-flex border px-6 py-3 rounded-full text-sm font-semibold hover:bg-black hover:text-white transition" style={{borderColor: '#0A2A7A', color: '#0A2A7A'}}>
        ← Back to Our Method
      </Link>
    </main>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F5F3EC] text-[#2A2A2A]">
      {/* NAV */}
      <header className="w-full border-b border-[#D9D4C7] bg-[#F5F3EC]/80 backdrop-blur supports-[backdrop-filter]:bg-[#F5F3EC]/60">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 h-20 flex items-center justify-between">
          {/* Left: Logo + Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="NŪVO PROPERTY GROUP"
              className="h-10 w-10 rounded-full object-contain border border-[#D9D4C7] bg-[#F5F3EC]"
            />
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-[0.08em] text-[#2A2A2A]">
                NŪVO PROPERTY GROUP
              </span>
              <span className="text-[10px] tracking-wide text-[#9C8A5A]">
                Guaranteed Rent • Zero Fees
              </span>
            </div>
          </div>

          {/* Right: CTA */}
          <a
            className="hidden sm:inline-block bg-[#9C8A5A] text-white text-xs font-medium rounded-xl px-4 py-2 shadow-[0_16px_40px_-8px_rgba(156,138,90,0.5)] hover:opacity-90 transition"
            href="#contact"
          >
            Start the Conversation
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 md:px-12 lg:px-20 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto w-full">
        <div className="space-y-6">
          <div className="inline-block rounded-full border border-[#D9D4C7] bg-[#F5F3EC] px-3 py-1 text-xs tracking-wide uppercase text-[#9C8A5A]">
            NŪVO PROPERTY GROUP
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-[#2A2A2A]">
            Effortless Rental Stability.
            <span className="block text-[#5A564C]">
              We take care of the property. You stay free.
            </span>
          </h1>

          <p className="text-base md:text-lg leading-relaxed max-w-xl text-[#5A564C]">
            NŪVO offers a calm, fixed rental arrangement. You receive predictable
            income, without voids or day-to-day involvement. We simply step in,
            operate the property with care, and send you income. No chase. No
            pressure. Just stability if it suits you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a
              href="#contact"
              className="text-center font-medium rounded-2xl px-5 py-3 bg-[#9C8A5A] text-white shadow-[0_20px_60px_-5px_rgba(156,138,90,0.45)] hover:opacity-90 transition"
            >
              Explore Guaranteed Rent
            </a>
            <a
              href="#contact"
              className="text-center font-medium rounded-2xl px-5 py-3 border border-[#D9D4C7] text-[#2A2A2A] bg-[#F5F3EC] hover:bg-[#EFEBDD] transition"
            >
              Request a Calm Assessment
            </a>
          </div>

          <div className="text-xs pt-4 text-[#9C8A5A]">
            Direct with NŪVO • Manchester &amp; Greater Manchester • Fully insured
          </div>
        </div>

        {/* Flow Card */}
        <div className="bg-white border border-[#D9D4C7] rounded-2xl p-6 md:p-8 shadow-[0_30px_120px_-20px_rgba(0,0,0,0.2)]">
          <div className="text-sm mb-2 text-[#9C8A5A]">How it flows</div>
          <div className="space-y-5 text-sm text-[#2A2A2A]">
            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#EFEBDD] text-[#2A2A2A] font-medium border border-[#D9D4C7]">
                1
              </div>
              <div>
                <div className="font-medium text-[#2A2A2A]">We view your property</div>
                <div className="text-[#5A564C] text-sm">
                  Short visit (around 30 mins). We look at safety, layout, and how
                  it fits our corporate / serviced model.
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#EFEBDD] text-[#2A2A2A] font-medium border border-[#D9D4C7]">
                2
              </div>
              <div>
                <div className="font-medium text-[#2A2A2A]">You receive an offer</div>
                <div className="text-[#5A564C] text-sm">
                  You receive a proposal for guaranteed rent, paid quarterly in
                  advance — independent of occupancy. If it feels right for you,
                  we move forward. If not, we leave things with respect.
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#EFEBDD] text-[#2A2A2A] font-medium border border-[#D9D4C7]">
                3
              </div>
              <div>
                <div className="font-medium text-[#2A2A2A]">NŪVO runs the asset</div>
                <div className="text-[#5A564C] text-sm">
                  Safety compliance, daily upkeep, respectful guests, professional
                  cleaning, check-in / check-out. You’re not pulled into noise.
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-4">
              <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#EFEBDD] text-[#2A2A2A] font-medium border border-[#D9D4C7]">
                4
              </div>
              <div>
                <div className="font-medium text-[#2A2A2A]">
                  You stay above the stress
                </div>
                <div className="text-[#5A564C] text-sm">
                  No tenant calls. No agency fees. No sudden voids. Your position
                  is protected.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="px-6 md:px-12 lg:px-20 pb-16 md:pb-24 grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto w-full">
        {[
          {
            title: "Guaranteed rent",
            body:
              "Fixed income every quarter. You get paid even if the property is empty.",
          },
          {
            title: "0% management fee",
            body:
              "We do not charge tenant-find, management, or renewal fees. Ever.",
          },
          {
            title: "Asset protection",
            body:
              "We clean, inspect, and maintain the property at our cost to keep it performing and protected.",
          },
          {
            title: "8% profit share",
            body:
              "At year end, you receive an 8% share of net profits. Upside with no downside.",
          },
        ].map((card, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[#D9D4C7] bg-white p-5 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.18)]"
          >
            <div className="text-sm text-[#9C8A5A]">
              {String(idx + 1).padStart(2, "0")}
            </div>
            <div className="text-lg font-semibold text-[#2A2A2A] mt-1">
              {card.title}
            </div>
            <div className="text-sm text-[#5A564C] mt-2 leading-relaxed">
              {card.body}
            </div>
          </div>
        ))}
      </section>

      {/* Comparison Section */}
      <section className="px-6 md:px-12 lg:px-20 pb-16 md:pb-24 max-w-5xl mx-auto w-full">
        <div className="rounded-2xl border border-[#D9D4C7] bg-white p-6 md:p-8 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.18)]">
          <h2 className="text-xl md:text-2xl font-semibold text-[#2A2A2A] mb-6">
            Why landlords flow with NŪVO instead of fighting the market
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            {/* Traditional Agent */}
            <div className="bg-[#F5F3EC] border border-[#D9D4C7] rounded-xl p-4">
              <div className="text-[#9C8A5A] text-xs uppercase tracking-wide mb-2">
                Traditional Agent
              </div>
              <ul className="space-y-2 text-[#5A564C]">
                <li>Charges you 10–15% in fees</li>
                <li>Your income depends on occupancy</li>
                <li>Calls you whenever there's a problem</li>
                <li>You carry the legal and financial risk</li>
              </ul>
            </div>

            {/* NŪVO Model */}
            <div className="bg-[#EFEBDD] border border-[#D9D4C7] rounded-xl p-4">
              <div className="text-[#2A2A2A] text-xs uppercase tracking-wide mb-2">
                NŪVO Model
              </div>
              <ul className="space-y-2 text-[#2A2A2A]">
                <li>We pay you guaranteed rent, quarterly in advance</li>
                <li>Your income is fixed and predictable</li>
                <li>We handle guests, compliance, cleaners, upkeep</li>
                <li>We carry the operational risk, not you</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section
        id="contact"
        className="px-6 md:px-12 lg:px-20 pb-24 scroll-mt-24 max-w-5xl mx-auto w-full"
      >
        <div className="rounded-2xl border border-[#D9D4C7] bg-white p-6 md:p-8 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.18)] grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-[#2A2A2A] leading-tight">
              If this feels aligned, we can talk — no obligation
            </h2>
            <p className="text-sm leading-relaxed text-[#5A564C]">
              We work with a small number of landlords at a time in Manchester
              and Greater Manchester. If your property is a match, we’ll share
              terms. If it’s not aligned, we’ll still give you clarity and wish
              you well.
            </p>
            <div className="text-sm leading-relaxed text-[#2A2A2A]">
              <div>Karim Abuzaid — Director</div>
              <div>NŪVO PROPERTY GROUP</div>
              <div>24 Hood Street, Jactin House, Manchester</div>
              <div>nuvo6103@gmail.com</div>
              <div>+44 7736 693168</div>
            </div>
          </div>

          {/* Static form */}
          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex flex-col text-sm">
                <label className="text-[#2A2A2A] mb-1">Name</label>
                <input
                  className="bg-[#F5F3EC] border border-[#D9D4C7] rounded-xl px-3 py-2 text-[#2A2A2A] placeholder-[#9C8A5A]/70 focus:outline-none focus:ring-2 focus:ring-[#9C8A5A]"
                  placeholder="Your full name"
                />
              </div>
              <div className="flex flex-col text-sm">
                <label className="text-[#2A2A2A] mb-1">Phone</label>
                <input
                  className="bg-[#F5F3EC] border border-[#D9D4C7] rounded-xl px-3 py-2 text-[#2A2A2A] placeholder-[#9C8A5A]/70 focus:outline-none focus:ring-2 focus:ring-[#9C8A5A]"
                  placeholder="+44..."
                />
              </div>
            </div>

            <div className="flex flex-col text-sm">
              <label className="text-[#2A2A2A] mb-1">
                Property Postcode / Area
              </label>
              <input
                className="bg-[#F5F3EC] border border-[#D9D4C7] rounded-xl px-3 py-2 text-[#2A2A2A] placeholder-[#9C8A5A]/70 focus:outline-none focus:ring-2 focus:ring-[#9C8A5A]"
                placeholder="e.g. M4, Ancoats"
              />
            </div>

            <div className="flex flex-col text-sm">
              <label className="text-[#2A2A2A] mb-1">
                Anything we should know?
              </label>
              <textarea
                rows={4}
                className="bg-[#F5F3EC] border border-[#D9D4C7] rounded-xl px-3 py-2 text-[#2A2A2A] placeholder-[#9C8A5A]/70 focus:outline-none focus:ring-2 focus:ring-[#9C8A5A]"
                placeholder="Vacant now, just refurbished, HMO, etc."
              />
            </div>

            <button className="w-full text-white font-medium rounded-2xl px-5 py-3 bg-[#9C8A5A] shadow-[0_20px_60px_-5px_rgba(156,138,90,0.45)] hover:opacity-90 transition text-sm">
              Start the Conversation
            </button>

            <div className="text-[10px] text-[#9C8A5A] text-center leading-relaxed">
              By submitting you agree to be contacted by NŪVO PROPERTY GROUP
              regarding a rental proposal for your property. No spam. No
              obligation.
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

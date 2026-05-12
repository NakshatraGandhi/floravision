'use client'

export default function HeroBanner() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d1a0d 0%, #141f14 60%, #1a2a1a 100%)' }}
    >
      {/* Background plant image - blurred centre */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1508022713622-df2d8fb7b4cd?w=1200&q=60"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-25"
          style={{ filter: 'saturate(0.6) brightness(0.5)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1a0d]/80 via-transparent to-[#141f14]/90" />
      </div>

      {/* Navbar spacer */}
      <div className="h-14 md:h-16 flex-shrink-0" />

      {/* Hero content */}
      <div className="relative z-10 flex-1 max-w-6xl mx-auto w-full px-5 md:px-8 flex flex-col justify-center py-12">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">

          {/* Left side */}
          <div className="flex-1 max-w-lg">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary leading-tight mb-4">
              Earth's Exhale
            </h1>
            <p className="text-text-secondary text-sm leading-relaxed mb-7 max-w-sm">
              "Earth's Exhale" symbolizes the purity and vitality of the Earth's natural
              environment and its essential role in sustaining life.
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <button className="btn-buy text-sm px-5 py-2">
                Buy Now
              </button>
              <button className="flex items-center gap-2 text-text-secondary text-sm hover:text-text-primary transition-colors">
                <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center flex-shrink-0 hover:border-white/60 transition-colors">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M6.5 2a.5.5 0 000 1h4.793L2.146 12.146a.5.5 0 00.708.708L12 3.707V8.5a.5.5 0 001 0V2.5a.5.5 0 00-.5-.5h-6z" />
                  </svg>
                </span>
                Live Demo...
              </button>
            </div>

            {/* Testimonial floating card */}
            <div className="mt-10 dark-card p-4 max-w-xs flex items-start gap-3">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80"
                alt="Ronnie Hamill"
                className="w-9 h-9 rounded-full object-cover flex-shrink-0 border border-white/10"
              />
              <div>
                <p className="text-text-primary text-xs font-semibold mb-0.5">Ronnie Hamill</p>
                <div className="flex gap-0.5 mb-1.5">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className="w-2.5 h-2.5 star" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-text-muted text-[10px] leading-relaxed">
                  I can't express how thrilled I am with my new natural plants! They bring such a
                  fresh and vibrant energy to my home.
                </p>
              </div>
            </div>
          </div>

          {/* Right side - featured plant card */}
          <div className="lg:w-56 xl:w-64 flex-shrink-0">
            <div className="dark-card p-4">
              <div className="h-36 flex items-end justify-center mb-3 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1585689718394-ef8e293ba8b0?w=400&q=80"
                  alt="Aglaonema plant"
                  className="h-40 w-auto object-contain drop-shadow-xl"
                />
              </div>
              <p className="text-text-muted text-[10px] mb-0.5">Indoor Plant</p>
              <div className="flex items-center justify-between mb-3">
                <p className="text-text-primary text-sm font-semibold">Aglaonema plant</p>
                <button aria-label="Next plant" className="text-text-secondary hover:text-text-primary transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <button className="btn-buy w-full justify-center text-xs py-1.5">
                Buy Now
              </button>
              {/* Dots */}
              <div className="flex gap-1.5 justify-center mt-3">
                <span className="dot active" />
                <span className="dot" />
                <span className="dot" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

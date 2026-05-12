import SectionHeading from './SectionHeading'

const trendingPlants = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?w=400&q=80',
    imageAlt: 'Desk decoration plant in a round white pot',
    title: 'For Your Desks Decorations',
    description:
      'I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!',
    price: 'Rs. 599/-',
    imagePosition: 'left',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80',
    imageAlt: 'Small succulent in a light blue pot',
    title: 'For Your Desks Decorations',
    description:
      'The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming.',
    price: 'Rs. 399/-',
    imagePosition: 'right',
  },
]

export default function TrendingPlants() {
  return (
    <section
      id="trending"
      className="py-16 relative"
      style={{ background: 'linear-gradient(180deg, #141f14 0%, #0f1a0f 100%)' }}
    >
      {/* Background blurred plant image */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1463154545680-d59320fd685d?w=900&q=40"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-10"
          style={{ filter: 'blur(4px) saturate(0.5)' }}
        />
        <div className="absolute inset-0 bg-[#0f1a0f]/60" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8">
        {/* Section title */}
        <div className="flex justify-center mb-10">
          <SectionHeading>Our Trendy plants</SectionHeading>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-5">
          {trendingPlants.map((plant) => (
            <div
              key={plant.id}
              className="dark-card flex items-center gap-0 overflow-visible relative min-h-[140px] md:min-h-[160px]"
            >
              {plant.imagePosition === 'left' ? (
                <>
                  {/* Plant image - left, overflows */}
                  <div className="relative flex-shrink-0 w-44 md:w-52 h-full flex items-end justify-center overflow-visible">
                    <img
                      src={plant.image}
                      alt={plant.imageAlt}
                      className="h-40 md:h-48 w-auto object-contain drop-shadow-2xl relative -mb-0 z-10"
                      style={{ marginBottom: '-8px' }}
                    />
                  </div>

                  {/* Text content - right */}
                  <div className="flex-1 py-6 pr-5 pl-2">
                    <h3 className="text-text-primary font-semibold text-sm md:text-base mb-2 leading-snug">
                      {plant.title}
                    </h3>
                    <p className="text-text-muted text-xs leading-relaxed mb-3 max-w-xs">
                      {plant.description}
                    </p>
                    <p className="text-text-primary font-semibold text-sm mb-4">{plant.price}</p>
                    <div className="flex items-center gap-2">
                      <button className="btn-explore">Explore</button>
                      <button className="btn-cart" aria-label="Add to cart">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Text content - left */}
                  <div className="flex-1 py-6 pl-5 pr-2">
                    <h3 className="text-text-primary font-semibold text-sm md:text-base mb-2 leading-snug">
                      {plant.title}
                    </h3>
                    <p className="text-text-muted text-xs leading-relaxed mb-3 max-w-xs">
                      {plant.description}
                    </p>
                    <p className="text-text-primary font-semibold text-sm mb-4">{plant.price}</p>
                    <div className="flex items-center gap-2">
                      <button className="btn-explore">Explore</button>
                      <button className="btn-cart" aria-label="Add to cart">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <path d="M16 10a4 4 0 01-8 0" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Plant image - right */}
                  <div className="relative flex-shrink-0 w-44 md:w-52 flex items-end justify-center overflow-visible">
                    <img
                      src={plant.image}
                      alt={plant.imageAlt}
                      className="h-40 md:h-48 w-auto object-contain drop-shadow-2xl"
                      style={{ marginBottom: '-8px' }}
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

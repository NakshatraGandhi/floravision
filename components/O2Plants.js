'use client'

import { useState } from 'react'
import SectionHeading from './SectionHeading'

const o2Plants = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1585689718394-ef8e293ba8b0?w=500&q=80',
    imageAlt: 'Aglaonema plant',
    title: 'We Have Small And Best O2 Plants Collection\'s',
    description1:
      'Oxygen-producing plants, often referred to as "O2 plants," are those that release oxygen into the atmosphere through the process of photosynthesis.',
    description2:
      'Many plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This makes the air cleaner and healthier to breathe.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500&q=80',
    imageAlt: 'Snake plant',
    title: 'Snake Plant — Nature\'s Air Purifier',
    description1:
      'The Sansevieria, or snake plant, is one of the most effective O2-producing plants you can grow indoors, releasing oxygen even at night.',
    description2:
      'Perfect for bedrooms and offices, this low-maintenance plant tolerates low light and irregular watering while continuously improving your air quality.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1446071103084-c257b5f70672?w=500&q=80',
    imageAlt: 'Aloe vera plant',
    title: 'Aloe Vera — Heal & Breathe Better',
    description1:
      'Aloe vera is a dual-purpose O2 plant that not only produces fresh oxygen but also has powerful healing properties for skin and minor burns.',
    description2:
      'Keep one on your windowsill and enjoy the benefits of cleaner indoor air alongside easy access to its soothing gel whenever you need it.',
  },
]

export default function O2Plants() {
  const [active, setActive] = useState(0)
  const plant = o2Plants[active]

  return (
    <section
      id="o2plants"
      className="py-16"
      style={{ background: '#0f1a0f' }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex justify-center mb-10">
          <SectionHeading>Our Best o2</SectionHeading>
        </div>

        {/* Slide card */}
        <div className="dark-card overflow-visible">
          <div className="flex flex-col md:flex-row items-center gap-0 min-h-[260px] md:min-h-[300px]">
            {/* Plant image - left, overflows top */}
            <div className="relative flex-shrink-0 w-full md:w-72 lg:w-80 flex items-end justify-center overflow-visible pt-6 md:pt-0">
              <img
                src={plant.image}
                alt={plant.imageAlt}
                key={plant.id}
                className="h-56 md:h-72 w-auto object-contain drop-shadow-2xl transition-all duration-500"
                style={{ marginBottom: '-1px' }}
              />
            </div>

            {/* Text - right */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
              <h3 className="text-text-primary font-semibold text-base md:text-lg leading-snug mb-4">
                {plant.title}
              </h3>
              <p className="text-text-muted text-xs leading-relaxed mb-3">
                {plant.description1}
              </p>
              <p className="text-text-muted text-xs leading-relaxed mb-6">
                {plant.description2}
              </p>

              {/* Controls row */}
              <div className="flex items-center justify-between">
                <button className="btn-explore">Explore</button>

                <div className="flex items-center gap-3">
                  {/* Prev */}
                  <button
                    onClick={() => setActive((a) => (a - 1 + o2Plants.length) % o2Plants.length)}
                    aria-label="Previous plant"
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  <span className="text-text-muted text-xs tabular-nums">
                    0{active + 1}/0{o2Plants.length}
                  </span>

                  {/* Next */}
                  <button
                    onClick={() => setActive((a) => (a + 1) % o2Plants.length)}
                    aria-label="Next plant"
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2 justify-center mt-5">
          {o2Plants.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                active === i ? 'w-7 bg-text-primary' : 'w-4 bg-text-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

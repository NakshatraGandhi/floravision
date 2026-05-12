'use client'

import { useState } from 'react'
import SectionHeading from './SectionHeading'

const plants = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1585689718394-ef8e293ba8b0?w=400&q=80',
    name: 'Aglaonema plant',
    description:
      'The Aglaonema plant, commonly known as Chinese Evergreen known for its attractive foliage and ease of care.',
    price: 'Rs. 300/-',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?w=400&q=80',
    name: 'Plantain Lilies',
    description:
      'Hostas are primarily grown for their lush, decorative leaves, which come in a wide variety of shapes, sizes.',
    price: 'Rs. 380/-',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80',
    name: 'Cactus',
    description:
      'It is known for their ability to thrive in arid environments.',
    price: 'Rs. 259/-',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=80',
    name: 'Swiss cheese Plant',
    description:
      'It is a popular tropical houseplant known for its distinctive, perforated leaves.',
    price: 'Rs. 400/-',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80',
    name: 'Sansevieria plant',
    description:
      'A popular indoor plant admired for its striking appearance and low-maintenance nature.',
    price: 'Rs. 450/-',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1446071103084-c257b5f70672?w=400&q=80',
    name: 'Agave plant',
    description:
      'The Agave plant is a genus of succulent plants known for their striking rosette of thick, fleshy leaves and architectural forms.',
    price: 'Rs. 359/-',
  },
]

function PlantCard({ image, name, description, price }) {
  const [added, setAdded] = useState(false)

  function handleCart() {
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <div className="dark-card flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:border-white/10 group">
      {/* Plant image */}
      <div
        className="flex items-end justify-center overflow-hidden rounded-t-card"
        style={{ height: '160px', background: 'rgba(255,255,255,0.02)' }}
      >
        <img
          src={image}
          alt={name}
          className="h-40 w-auto object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
          style={{ marginBottom: '-4px' }}
        />
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-text-primary font-semibold text-sm mb-1.5 leading-snug">{name}</h3>
        <p className="text-text-muted text-[11px] leading-relaxed flex-1 mb-3">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-text-primary text-xs font-semibold">{price}</span>
          <button
            onClick={handleCart}
            aria-label={`Add ${name} to cart`}
            className={`btn-cart transition-all duration-200 ${
              added ? 'bg-green-brand border-green-brand' : ''
            }`}
          >
            {added ? (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function TopSellingPlants() {
  return (
    <section
      id="shop"
      className="py-16"
      style={{ background: '#0f1a0f' }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex justify-center mb-10">
          <SectionHeading>Our Top Selling Plants</SectionHeading>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {plants.map((plant) => (
            <PlantCard key={plant.id} {...plant} />
          ))}
        </div>
      </div>
    </section>
  )
}

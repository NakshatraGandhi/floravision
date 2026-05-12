import SectionHeading from './SectionHeading'

const reviews = [
  {
    id: 1,
    name: 'Shelly Russel',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    rating: 5,
    review:
      'Just got my hands on some absolutely awesome plants, and I couldn\'t be happier!',
  },
  {
    id: 2,
    name: 'Lula Rolfson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    rating: 5,
    review:
      'Each one has its own unique charm and personality, and they\'ve already started brightening up my space. The vibrant colors and fresh greenery make such a huge difference in my home.',
  },
  {
    id: 3,
    name: 'Carol Huels',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
    rating: 5,
    review:
      'It\'s like bringing a little piece of nature indoors. Definitely worth the investment—my plant collection has never looked better!',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`w-3 h-3 ${i < count ? 'star' : 'text-text-muted'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function ReviewCard({ name, avatar, rating, review }) {
  return (
    <div className="dark-card p-4 flex flex-col gap-3">
      {/* Reviewer info */}
      <div className="flex items-center gap-2.5">
        <img
          src={avatar}
          alt={name}
          className="w-9 h-9 rounded-full object-cover border border-white/10 flex-shrink-0"
        />
        <div>
          <p className="text-text-primary text-xs font-semibold leading-tight">{name}</p>
          <Stars count={rating} />
        </div>
      </div>

      {/* Review text */}
      <p className="text-text-muted text-[11px] leading-relaxed">{review}</p>
    </div>
  )
}

export default function CustomerReviews() {
  return (
    <section
      id="reviews"
      className="py-16"
      style={{ background: '#0f1a0f' }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex justify-center mb-10">
          <SectionHeading>Customer Review</SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>
      </div>
    </section>
  )
}

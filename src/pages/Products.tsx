import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import { IMAGES } from '../lib/constants'

const categories = [
  {
    image: IMAGES.jelly,
    title: 'Jelly Products',
    description:
      'Our flagship line of bear-shaped jellies, fruit-flavored gummies, and premium jelly collections. Vibrant colors, playful shapes, and export-ready packaging designed for international retail.',
  },
  {
    image: IMAGES.novelty,
    title: 'Novelty Candy',
    description:
      'Innovative confectionery that surprises and delights. From interactive packaging to unique flavor combinations, our novelty range captures attention on any shelf.',
  },
  {
    image: IMAGES.fruitJelly,
    title: 'Fruit Jelly',
    description:
      'Natural fruit-inspired jellies with bold flavors and clean ingredient profiles. Perfect for health-conscious consumers who still want indulgence.',
  },
  {
    image: IMAGES.seasonal,
    title: 'Seasonal Collections',
    description:
      'Limited-edition product lines for holidays, celebrations, and regional events. Designed to create urgency and drive premium gifting occasions.',
  },
]

const pipeline = [
  {
    icon: '💡',
    title: 'New Concepts',
    description: 'Interactive and surprise confectionery formats in development.',
  },
  {
    icon: '📦',
    title: 'Custom Packaging',
    description: 'Bespoke packaging solutions for partners and premium brands.',
  },
  {
    icon: '🥗',
    title: 'Healthy Options',
    description: 'Reduced-sugar and functional confectionery for modern consumers.',
  },
  {
    icon: '✨',
    title: 'Premium Line',
    description: 'Luxury gift collections targeting high-end retail channels.',
  },
]

export default function Products() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Our Product Portfolio
            </h1>
            <p className="text-lg text-moong-muted max-w-2xl mx-auto">
              A growing range of confectionery products designed for international markets — with an innovation
              pipeline that shows where we're headed next.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          {categories.map((category, i) => (
            <FadeIn key={category.title} delay={i * 50}>
              <div
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="rounded-3xl overflow-hidden shadow-lg">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-[300px] md:h-[400px] object-cover"
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{category.title}</h2>
                  <p className="text-moong-muted text-lg leading-relaxed">{category.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Future Pipeline */}
      <section className="py-20 md:py-28 bg-moong-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Future Pipeline"
              subtitle="Our roadmap signals growth — new categories, formats, and market opportunities ahead"
            />
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pipeline.map((item, i) => (
              <FadeIn key={item.title} delay={i * 80}>
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-moong-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

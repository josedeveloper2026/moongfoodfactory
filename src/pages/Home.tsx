import { Link } from 'react-router-dom'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import FadeIn from '../components/FadeIn'
import { IMAGES } from '../lib/constants'

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: 'Product Design',
    description: 'Innovative confectionery concepts from idea to shelf-ready products.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Manufacturing',
    description: 'Scalable production with experienced teams and export-ready facilities.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
    title: 'Packaging',
    description: 'Premium, giftable packaging that stands out on international shelves.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'International Markets',
    description: 'Products designed and certified for export across regions.',
  },
]

const products = [
  {
    image: IMAGES.jelly,
    title: 'Jelly Products',
    description: 'Bear-shaped jellies, fruit flavors, and premium jelly collections.',
  },
  {
    image: IMAGES.novelty,
    title: 'Novelty Candy',
    description: 'Fun, innovative confectionery that delights consumers of all ages.',
  },
  {
    image: IMAGES.gift,
    title: 'Gift Packaging',
    description: 'Beautifully packaged products perfect for gifting and premium retail.',
  },
  {
    image: IMAGES.seasonal,
    title: 'Seasonal Collections',
    description: 'Limited-edition lines for holidays and special occasions.',
  },
]

const whyMoong = [
  {
    title: 'Experienced Founders',
    description:
      'Leadership with proven manufacturing experience and a track record of building successful food brands.',
  },
  {
    title: 'Scalable Production',
    description:
      'Production capacity designed to serve regional markets and scale toward international export.',
  },
  {
    title: 'Strong Branding',
    description:
      'We build consumer brands — not just private-label manufacturing. Design and identity are core strengths.',
  },
  {
    title: 'Expansion Strategy',
    description:
      'Starting in Armenia with a clear vision to reach the Middle East, CIS, and European markets.',
  },
  {
    title: 'Innovation Pipeline',
    description:
      'New packaging concepts, premium confectionery, and giftable products in active development.',
  },
]

const investorReasons = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Manufacturing Experience',
    description: 'Experienced production team with deep expertise in confectionery manufacturing.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Brand Development',
    description: 'Not just manufacturing — we build brands with distinctive identity and market appeal.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Export Vision',
    description: 'Designed for international markets from day one — packaging, quality, and compliance.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Bringing{' '}
                <span className="text-moong-red">Joy</span>
                <br />
                to Every Bite
              </h1>
              <p className="mt-6 text-lg md:text-xl text-moong-muted max-w-lg leading-relaxed">
                Innovative confectionery products designed, manufactured and branded for international markets.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/company">Learn More</Button>
                <Button to="/contact" variant="ghost" className="!px-4">
                  Contact Us
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Button>
              </div>
            </div>

            <div className="relative animate-fade-up-delay-2">
              <div className="absolute -top-8 -right-8 w-64 h-64 bg-moong-red/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-moong-turquoise/20 rounded-full blur-3xl" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-moong-red/10">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-moong-red/90 -skew-x-12 translate-x-1/4" />
                <img
                  src={IMAGES.heroJar}
                  alt="Colorful jelly products in a jar"
                  className="relative w-full h-[400px] md:h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 md:py-28 bg-moong-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={IMAGES.lifestyle}
                  alt="Moong product lifestyle"
                  className="w-full h-[350px] md:h-[450px] object-cover object-center"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Who We Are</h2>
                <p className="text-moong-muted text-lg leading-relaxed mb-4">
                  Moong is a product innovation company specializing in jelly products, novelty confectionery,
                  premium packaging, and export-ready manufacturing. We combine creative product design with
                  rigorous production standards.
                </p>
                <p className="text-moong-muted text-lg leading-relaxed">
                  Our team brings together expertise in branding, manufacturing, and international market
                  development — building scalable consumer brands, not just candy.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="What We Do"
              subtitle="End-to-end capabilities from concept to international shelf"
            />
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={i * 100}>
                <div className="text-center p-6 rounded-2xl hover:bg-moong-gray/50 transition-colors duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-moong-red/10 text-moong-red mb-5">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                  <p className="text-moong-muted text-sm leading-relaxed">{service.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="py-20 md:py-28 bg-moong-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Our Products"
              subtitle="A diverse portfolio of confectionery designed for modern consumers"
            />
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <FadeIn key={product.title} delay={i * 80}>
                <Link
                  to="/products"
                  className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-1 group-hover:text-moong-red transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-moong-muted text-sm leading-relaxed">{product.description}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Moong */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              title="Why Moong?"
              subtitle="We're building a scalable consumer brand — not just making candy"
            />
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {whyMoong.map((item, i) => (
              <FadeIn key={item.title} delay={i * 80}>
                <div className="p-6 rounded-2xl border border-moong-gray-dark/50 hover:border-moong-red/30 hover:shadow-md transition-all duration-300">
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-moong-muted text-sm leading-relaxed">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Investors Like Us */}
      <section className="py-20 md:py-28 bg-moong-red text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              light
              title="Why Partners & Investors Choose Moong"
              subtitle="The strengths that set us apart in the confectionery industry"
            />
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {investorReasons.map((reason, i) => (
              <FadeIn key={reason.title} delay={i * 100}>
                <div className="text-center p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/15 text-white mb-5">
                    {reason.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
                  <p className="text-white/80 leading-relaxed">{reason.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Let's Build Something Together
            </h2>
            <p className="text-moong-muted text-lg mb-8">
              Interested in partnering with us? Reach out to our founders.
            </p>
            <Button to="/contact">Contact Us</Button>
          </FadeIn>
        </div>
      </section>
    </>
  )
}

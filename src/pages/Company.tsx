import FadeIn from '../components/FadeIn'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { IMAGES } from '../lib/constants'

const timeline = [
  { step: 'Idea', icon: '💡' },
  { step: 'Design', icon: '✏️' },
  { step: 'Prototype', icon: '🔬' },
  { step: 'Manufacturing', icon: '🏭' },
  { step: 'Branding', icon: '🎨' },
  { step: 'Export', icon: '🌎' },
]

const team = [
  {
    name: 'Abbas Siadati',
    role: 'CEO, SarSabz Distribution · Co-Founder, Bamdad Heren Manufacturing',
    image: IMAGES.team[0],
    bio: 'Abbas Siadati is a business leader with over 20 years of experience in sales, market development, and the food industry. He serves as CEO of SarSabz Distribution and is a co-founder of Bamdad Heren Manufacturing. His expertise includes building and managing distribution networks, developing strategic brand partnerships, leading high-performing sales teams, and driving sustainable business growth through strong customer relationships and market expansion.',
  },
  { name: 'Co-Founder', role: 'Co-Founder', image: IMAGES.team[1] },
  { name: 'Operations', role: 'Operations Director', image: IMAGES.team[2] },
  { name: 'Manufacturing', role: 'Head of Manufacturing', image: IMAGES.team[3] },
  { name: 'Brand', role: 'Brand & Design Lead', image: IMAGES.team[4] },
]

const lookingFor = [
  'Strategic Partners',
  'Investors',
  'Distributors',
  'Accelerators',
]

export default function Company() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeIn>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Building the Next Generation Food Brand
              </h1>
              <p className="mt-6 text-lg text-moong-muted leading-relaxed">
                Moong is on a mission to become a leading confectionery brand — combining manufacturing excellence
                with bold product innovation and international ambition.
              </p>
            </FadeIn>
            <FadeIn delay={150}>
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={IMAGES.factory}
                  alt="Moong manufacturing facility"
                  className="w-full h-[300px] md:h-[400px] object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28 bg-moong-gray">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 text-center">Our Story</h2>
            <div className="space-y-6 text-moong-muted text-lg leading-relaxed">
              <p>
                Moong was founded by entrepreneurs with deep experience in food manufacturing and brand
                development. Drawing on years of success in confectionery production, the team recognized an
                opportunity to build a modern, export-ready food brand from Armenia.
              </p>
              <p>
                Today, Moong operates at the intersection of product innovation, premium packaging, and scalable
                manufacturing — creating confectionery products that compete on design and quality, not just price.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10">
            <FadeIn>
              <div className="p-8 md:p-10 rounded-3xl bg-moong-red text-white h-full">
                <h3 className="text-2xl font-bold mb-4">Mission</h3>
                <p className="text-white/85 text-lg leading-relaxed">
                  To create innovative confectionery products that bring joy to consumers worldwide, while building
                  a scalable brand rooted in manufacturing excellence and creative design.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="p-8 md:p-10 rounded-3xl border-2 border-moong-gray-dark h-full">
                <h3 className="text-2xl font-bold mb-4">Vision</h3>
                <p className="text-moong-muted text-lg leading-relaxed">
                  To become a recognized international confectionery brand — starting in Armenia and expanding
                  across the Middle East, CIS, and Europe through strategic partnerships and export growth.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-moong-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <SectionHeading title="Our Strengths" subtitle="From idea to international shelf — our end-to-end process" />
          </FadeIn>
          <FadeIn delay={100}>
            <div className="relative">
              <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-moong-red/20" />
              <div className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-4">
                {timeline.map((item, i) => (
                  <div key={item.step} className="text-center relative">
                    <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white shadow-md text-2xl md:text-3xl mb-3 relative z-10">
                      {item.icon}
                    </div>
                    <p className="font-semibold text-sm md:text-base">{item.step}</p>
                    {i < timeline.length - 1 && (
                      <div className="md:hidden flex justify-center my-2">
                        <svg className="w-4 h-4 text-moong-red/40" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <SectionHeading title="Our Team" subtitle="Experienced leaders driving product innovation and growth" />
          </FadeIn>

          <FadeIn delay={80}>
            <div className="grid lg:grid-cols-[240px_1fr] gap-8 lg:gap-12 items-start mb-16 p-8 md:p-10 rounded-3xl bg-moong-gray">
              <div className="w-40 h-40 lg:w-60 lg:h-60 mx-auto lg:mx-0 rounded-full overflow-hidden shadow-lg ring-4 ring-white shrink-0">
                <img
                  src={team[0].image}
                  alt={team[0].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">{team[0].name}</h3>
                <p className="text-moong-red font-medium text-sm mb-4">{team[0].role}</p>
                <p className="text-moong-muted text-lg leading-relaxed">{team[0].bio}</p>
              </div>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.slice(1).map((member, i) => (
              <FadeIn key={member.role} delay={i * 80}>
                <div className="text-center">
                  <div className="w-28 h-28 md:w-32 md:h-32 mx-auto rounded-full overflow-hidden shadow-lg mb-4 ring-4 ring-moong-gray">
                    <img
                      src={member.image}
                      alt={member.role}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-bold">{member.name}</h3>
                  <p className="text-moong-muted text-sm mt-1">{member.role}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Looking For */}
      <section className="py-20 md:py-28 bg-moong-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Looking For</h2>
              <p className="text-moong-muted text-lg leading-relaxed mb-8">
                We're actively seeking partners who share our vision for building a scalable international
                confectionery brand. Whether you're an investor, distributor, or accelerator — we'd love to connect.
              </p>
              <Button to="/contact">Get in Touch</Button>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h3 className="font-bold text-lg mb-6 text-moong-red">We Are Looking For</h3>
                <ul className="space-y-4">
                  {lookingFor.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-moong-red/10 text-moong-red text-sm font-bold">
                        ✓
                      </span>
                      <span className="font-medium text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'

const tiers = [
  {
    name: 'Email',
    price: 'Free',
    tagline: 'Start here. No signup required.',
    features: [
      'Forward any deck to analyze@in.getpegasus.ai',
      'Full IC brief delivered to your inbox in minutes',
      'Team, market, product, traction, competition, and terms analysis',
      'Usage limits apply',
    ],
    cta: 'Get started',
    ctaLink: 'mailto:analyze@in.getpegasus.ai',
    highlighted: false,
  },
  {
    name: 'Individual',
    price: '$249',
    period: '/month',
    tagline: 'Full platform access.',
    earlyAccess: 'Early Access: first 3 months free. No credit card required.',
    features: [
      'Everything in Email',
      'Web dashboard with deal history and search',
      'Chat interface: ask questions across your full deal history',
      'Thesis management, scored on every brief automatically',
      'Investment memory: the platform learns your patterns over time',
      'Fund analysis (LP/GP deck support)',
      'Analyst report export',
    ],
    cta: 'Get Early Access, free for 3 months',
    ctaLink: '/waitlist',
    highlighted: true,
  },
  {
    name: 'Team',
    price: 'Contact us',
    tagline: 'Built for firms that need shared memory and IC-grade infrastructure.',
    features: [
      'Everything in Individual',
      'Shared deal workspace across partners and analysts',
      'IC committee workflow: memos, decision logs, searchable history',
      'Institutional memory layer: decisions survive partner turnover',
      'Portfolio intelligence: real-time monitoring and alerts',
      'White-label brief sharing with annotated markup',
      'SSO + user management',
      'Onboarding and dedicated support',
    ],
    cta: 'Contact us',
    ctaLink: '/contact',
    highlighted: false,
  },
]

const faqs = [
  {
    question: 'Is there a free option?',
    answer: 'Yes. The Email plan is free. Forward any deck to analyze@in.getpegasus.ai and get a full brief back with no account required. Usage limits apply. Early Access gives you three months of the Individual plan at no cost.',
  },
  {
    question: 'What makes the Individual plan worth $249/month?',
    answer: 'The brief is the same quality at every tier. What changes with Individual is memory. The platform starts tracking your decisions, calibrating to your thesis, and building the pattern recognition that makes every subsequent analysis more relevant. The first brief is valuable. The fiftieth is a different product.',
  },
  {
    question: 'What\'s in the Team plan?',
    answer: 'Team is built for firms where multiple people touch the same deal, decisions need to be documented for governance, and institutional memory is a real concern. If a partner left today, would the firm lose what they know? Team answers that question.',
  },
  {
    question: 'Can I switch plans?',
    answer: 'Yes, move between Email and Individual as needed. For Team setup and migration, contact us.',
  },
]

export default function Pricing() {
  return (
    <div className="min-h-screen bg-navy-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 leading-tight text-balance">
            Simple, transparent pricing.
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-navy-600 leading-relaxed max-w-2xl mx-auto">
            All plans include the full analyst team, live research, and the Pegasus brief. The difference is depth of platform access and memory.
          </p>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tiers.map((tier) => (
              <div 
                key={tier.name}
                className={`relative rounded-2xl p-8 ${
                  tier.highlighted 
                    ? 'bg-navy-900 text-navy-50 border-2 border-navy-700' 
                    : 'bg-card border-2 border-navy-200'
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-amber-500 text-navy-950 text-xs font-medium px-3 py-1 rounded-full">
                      Early Access
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className={`font-serif text-2xl ${tier.highlighted ? 'text-navy-50' : 'text-navy-950'}`}>
                    {tier.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className={`font-serif text-4xl ${tier.highlighted ? 'text-navy-50' : 'text-navy-950'}`}>
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className={tier.highlighted ? 'text-navy-400' : 'text-navy-500'}>
                        {tier.period}
                      </span>
                    )}
                  </div>
                  <p className={`mt-2 text-sm ${tier.highlighted ? 'text-navy-300' : 'text-navy-600'}`}>
                    {tier.tagline}
                  </p>
                  {tier.earlyAccess && (
                    <p className="mt-2 text-sm text-amber-400">
                      {tier.earlyAccess}
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${tier.highlighted ? 'text-navy-400' : 'text-navy-500'}`} />
                      <span className={`text-sm ${tier.highlighted ? 'text-navy-200' : 'text-navy-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button 
                  asChild
                  className={`w-full ${
                    tier.highlighted 
                      ? 'bg-navy-50 text-navy-950 hover:bg-navy-100' 
                      : 'bg-navy-900 text-navy-50 hover:bg-navy-800'
                  }`}
                >
                  <Link href={tier.ctaLink}>
                    {tier.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare Plans Table */}
      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-serif text-2xl lg:text-3xl text-navy-950 mb-8 text-center">
            Compare plans
          </h2>
          
          <div className="overflow-x-auto -mx-6 px-6">
            <div className="overflow-hidden rounded-xl border-2 border-navy-200 min-w-[560px]">
              <table className="w-full">
                <thead>
                  <tr className="bg-navy-100">
                    <th className="text-left px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-navy-700">Feature</th>
                    <th className="text-center px-2 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-navy-700">Email</th>
                    <th className="text-center px-2 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-navy-900 bg-navy-200/50">Individual</th>
                    <th className="text-center px-2 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-navy-700">Team</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-200">
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">IC-quality briefs</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">Live web research</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">Web dashboard</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">Deal history</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">Memory layer</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">Fund analysis</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">Shared workspace</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50 text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">IC workflow</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50 text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700">SSO</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center bg-navy-50/50 text-navy-400">—</td>
                    <td className="px-2 sm:px-6 py-3 sm:py-4 text-center"><Check className="w-4 h-4 text-emerald-500 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="py-12 lg:py-20 bg-card border-y border-navy-200">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="font-serif text-2xl lg:text-3xl text-navy-950 mb-8 text-center">
            Pricing FAQ
          </h2>
          
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-navy-200 pb-6">
                <h3 className="font-medium text-navy-950 mb-2">{faq.question}</h3>
                <p className="text-navy-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance max-w-2xl mx-auto">
            Start with Email. Upgrade when you're ready.
          </h2>
          <p className="mt-6 text-navy-600 text-lg max-w-xl mx-auto leading-relaxed">
            No commitment required. Forward a deck and see what Pegasus can do.
          </p>
          <div className="mt-10 flex justify-center">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 bg-navy-100 border border-navy-200 rounded-lg w-full sm:w-auto max-w-md">
              <span className="text-sm text-navy-600">Try it free:</span>
              <code className="text-xs sm:text-sm font-mono text-navy-900 bg-card px-2 py-1 rounded border border-navy-200 break-all">
                analyze@in.getpegasus.ai
              </code>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

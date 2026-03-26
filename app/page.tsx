import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { AgentCard } from '@/components/agent-card'
import { PegasusBrief } from '@/components/pegasus-brief'
import { Button } from '@/components/ui/button'
import { ArrowRight, Lock, Shield, X } from 'lucide-react'
import Link from 'next/link'

const agents = [
  {
    name: 'Team Analyst',
    role: 'FOUNDER & LEADERSHIP EVALUATION',
    description: 'Evaluates founder backgrounds, domain expertise, previous exits, and team composition. Assesses leadership track record and organizational readiness for scale.',
  },
  {
    name: 'Market Analyst',
    role: 'MARKET SIZE & TIMING',
    description: 'Analyzes total addressable market, market timing, regulatory environment, and macro trends. Validates TAM claims against bottom-up calculations.',
  },
  {
    name: 'Product Analyst',
    role: 'PRODUCT & TECHNOLOGY',
    description: 'Assesses product-market fit signals, technical architecture, defensibility, and product roadmap credibility. Evaluates competitive moats and IP strategy.',
  },
  {
    name: 'Traction Analyst',
    role: 'METRICS & MOMENTUM',
    description: 'Examines revenue growth, unit economics, retention curves, and engagement metrics. Identifies sustainable growth patterns versus vanity metrics.',
  },
  {
    name: 'Competition Analyst',
    role: 'COMPETITIVE LANDSCAPE',
    description: 'Maps direct and indirect competitors, analyzes market positioning, and assesses competitive response risk. Identifies potential acquirers and partnership opportunities.',
  },
  {
    name: 'Terms Analyst',
    role: 'DEAL STRUCTURE',
    description: 'Reviews proposed valuation against comparable transactions, analyzes cap table implications, and assesses term sheet provisions. Flags investor-unfriendly terms.',
  },
]

const synthesisAgent = {
  name: 'IC Chair',
  role: 'SYNTHESIS & VERDICT',
  description: 'Weighs all analyst perspectives to generate a unified investment thesis. Produces the final verdict, confidence score, and prioritized questions for founder due diligence. Simulates the voice of a senior partner presenting to an investment committee.',
}

export default function Home() {
  return (
    <div className="min-h-screen bg-navy-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 leading-tight text-balance">
              Every deal you've ever seen. Every deal in front of you now. Every deal worth seeing before it arrives.
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-navy-600 leading-relaxed max-w-2xl">
              One platform. One memory. A team of AI analysts that knows your thesis better with every decision you make.
            </p>
            
            {/* Dual CTA */}
            <div className="mt-10 flex flex-col gap-4">
              <Button 
                asChild
                size="lg"
                className="bg-navy-900 text-navy-50 hover:bg-navy-800 font-medium px-8 w-full sm:w-auto"
              >
                <Link href="/book">
                  Book a conversation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 px-4 py-3 bg-card border border-navy-200 rounded-lg">
                <span className="text-sm text-navy-600">Or try it yourself:</span>
                <code className="text-xs sm:text-sm font-mono text-navy-900 bg-navy-100 px-2 py-1 rounded break-all">
                  analyze@in.getpegasus.ai
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signal Strip */}
      <section className="py-6 bg-navy-100 border-y border-navy-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 lg:gap-16">
            <div className="flex items-center gap-2 text-navy-700">
              <Lock className="w-4 h-4" />
              <span className="text-sm">API-only AI processing</span>
            </div>
            <div className="flex items-center gap-2 text-navy-700">
              <Shield className="w-4 h-4" />
              <span className="text-sm">TLS + TDE encryption</span>
            </div>
            <div className="flex items-center gap-2 text-navy-700">
              <X className="w-4 h-4" />
              <span className="text-sm">Your data never trains AI models</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 lg:py-32 bg-card border-y border-navy-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wider text-navy-500 mb-4">THE PROBLEM</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance">
              Investment intelligence disappears after every deal
            </h2>
            <p className="mt-6 text-navy-600 leading-relaxed text-lg">
              Your team has seen thousands of pitches. The pattern recognition lives in their heads, not in your process. When someone leaves, that intelligence walks out the door. Every new analyst starts from zero.
            </p>
            <p className="mt-4 text-navy-600 leading-relaxed text-lg">
              Pegasus captures the judgment of your best investors and compounds it with every evaluation. The more you use it, the sharper it gets.
            </p>
          </div>
        </div>
      </section>

      {/* Meet Your Analysts Section + Brief Visual */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs tracking-wider text-navy-500 mb-4">MEET YOUR ANALYSTS</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance max-w-2xl">
              Specialized agents. One unified verdict.
            </h2>
            <p className="mt-4 text-navy-600 leading-relaxed max-w-2xl">
              Each agent focuses on a single dimension of the investment thesis, then the IC Chair synthesizes their perspectives into an actionable brief.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            {/* Agent Grid */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {agents.map((agent) => (
                <AgentCard key={agent.name} {...agent} />
              ))}
              <AgentCard {...synthesisAgent} isSynthesis />
            </div>

            {/* Brief Visual */}
            <div className="lg:col-span-1 sticky top-24">
              <p className="text-xs tracking-wider text-navy-500 mb-4 text-center lg:text-left">SAMPLE OUTPUT</p>
              <PegasusBrief />
            </div>
          </div>
        </div>
      </section>

      {/* Three Layers Section */}
      <section className="py-20 lg:py-32 bg-navy-900 text-navy-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16">
            <p className="text-xs tracking-wider text-navy-400 mb-4">THREE LAYERS OF INTELLIGENCE</p>
            <h2 className="font-serif text-3xl lg:text-4xl leading-tight text-balance max-w-2xl">
              Past, present, and future. All working for you.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-navy-700 rounded-lg overflow-hidden">
            {/* Past */}
            <div className="bg-navy-900 p-8 lg:p-10">
              <p className="text-xs tracking-wider text-navy-400 mb-2">PAST</p>
              <h3 className="font-serif text-2xl mb-4">Pattern Library</h3>
              <p className="text-navy-300 leading-relaxed">
                Every company you evaluate becomes part of your proprietary dataset. Pegasus learns what good looks like for your specific investment thesis, stage preference, and sector focus.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-navy-400">
                <li>Historical deal analysis</li>
                <li>Win/loss pattern recognition</li>
                <li>Thesis drift detection</li>
              </ul>
            </div>

            {/* Present */}
            <div className="bg-navy-900 p-8 lg:p-10">
              <p className="text-xs tracking-wider text-navy-400 mb-2">PRESENT</p>
              <h3 className="font-serif text-2xl mb-4">Live Evaluation</h3>
              <p className="text-navy-300 leading-relaxed">
                Forward a pitch deck to Pegasus and receive a comprehensive IC brief within minutes. Each evaluation draws on your accumulated intelligence and market context.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-navy-400">
                <li>IC-ready brief in minutes</li>
                <li>Six-dimension analysis</li>
                <li>Prioritized due diligence questions</li>
              </ul>
            </div>

            {/* Future */}
            <div className="bg-navy-900 p-8 lg:p-10">
              <p className="text-xs tracking-wider text-navy-400 mb-2">FUTURE</p>
              <h3 className="font-serif text-2xl mb-4">Predictive Edge</h3>
              <p className="text-navy-300 leading-relaxed">
                As your dataset grows, Pegasus identifies emerging patterns before they become obvious. Early signals on sectors, founders, and deal structures that outperform.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-navy-400">
                <li>Sector momentum signals</li>
                <li>Founder archetype analysis</li>
                <li>Valuation benchmarking</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Behavioral Arc Section */}
      <section className="py-20 lg:py-32 bg-card border-y border-navy-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16">
            <p className="text-xs tracking-wider text-navy-500 mb-4">HOW IT GETS SMARTER</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance max-w-2xl">
              From generic to genuinely yours
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-navy-200" />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Week 1 */}
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-navy-100 border-2 border-navy-200 flex items-center justify-center shrink-0 relative z-10">
                    <span className="font-serif text-navy-900 text-lg">W1</span>
                  </div>
                  <div>
                    <p className="text-xs tracking-wider text-navy-500">WEEK 1</p>
                    <h3 className="font-serif text-xl text-navy-950">Foundation</h3>
                  </div>
                </div>
                <p className="text-navy-600 leading-relaxed">
                  Pegasus delivers institutional-quality analysis using its base intelligence. Briefs are comprehensive but generic to your thesis.
                </p>
                <ul className="mt-4 space-y-1 text-sm text-navy-500">
                  <li>Standard IC brief format</li>
                  <li>Market-wide benchmarks</li>
                  <li>General due diligence questions</li>
                </ul>
              </div>

              {/* Month 3 */}
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-navy-200 border-2 border-navy-300 flex items-center justify-center shrink-0 relative z-10">
                    <span className="font-serif text-navy-900 text-lg">M3</span>
                  </div>
                  <div>
                    <p className="text-xs tracking-wider text-navy-500">MONTH 3</p>
                    <h3 className="font-serif text-xl text-navy-950">Calibration</h3>
                  </div>
                </div>
                <p className="text-navy-600 leading-relaxed">
                  With 50+ evaluations, Pegasus understands your preferences. Briefs reflect your stage focus, sector expertise, and red flag sensitivities.
                </p>
                <ul className="mt-4 space-y-1 text-sm text-navy-500">
                  <li>Thesis-aligned scoring</li>
                  <li>Portfolio-relative benchmarks</li>
                  <li>Personalized concern weighting</li>
                </ul>
              </div>

              {/* Month 6 */}
              <div className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-navy-900 border-2 border-navy-700 flex items-center justify-center shrink-0 relative z-10">
                    <span className="font-serif text-navy-50 text-lg">M6</span>
                  </div>
                  <div>
                    <p className="text-xs tracking-wider text-navy-500">MONTH 6</p>
                    <h3 className="font-serif text-xl text-navy-950">Compounding</h3>
                  </div>
                </div>
                <p className="text-navy-600 leading-relaxed">
                  Pegasus becomes your institutional memory. It surfaces patterns from your history, predicts your likely interest, and generates questions you would ask.
                </p>
                <ul className="mt-4 space-y-1 text-sm text-navy-500">
                  <li>Proactive pattern alerts</li>
                  <li>Interest prediction scoring</li>
                  <li>Partner-specific voice matching</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Also Works for Funds Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-navy-100 rounded-2xl p-8 lg:p-12 border border-navy-200">
            <div className="max-w-3xl">
              <p className="text-xs tracking-wider text-navy-500 mb-4">ALSO WORKS FOR FUNDS</p>
              <h2 className="font-serif text-3xl text-navy-950 leading-tight text-balance">
                You analyze companies. We also analyze the funds investing in them.
              </h2>
              <p className="mt-6 text-navy-600 leading-relaxed text-lg">
                For LPs and family offices allocating to funds, Pegasus runs a parallel analyst panel: GP track record, strategy coherence, portfolio attribution, performance against Cambridge Associates benchmarks, differentiation, and LP terms. Same architecture, same depth, built for the other side of the table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-20 lg:py-32 bg-navy-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl text-navy-50 leading-tight text-balance max-w-2xl mx-auto">
            Stop losing intelligence with every deal
          </h2>
          <p className="mt-6 text-navy-300 text-lg max-w-xl mx-auto leading-relaxed">
            Join the funds building compounding advantage with Pegasus.
          </p>
          <div className="mt-10 flex flex-col gap-4 items-center">
            <Button 
              asChild
              size="lg"
              className="bg-navy-50 text-navy-950 hover:bg-navy-100 font-medium px-8 w-full sm:w-auto"
            >
              <Link href="/book">
                Book a conversation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 px-4 py-3 bg-navy-900 border border-navy-700 rounded-lg w-full sm:w-auto">
              <span className="text-sm text-navy-400">Or send a deck to:</span>
              <code className="text-xs sm:text-sm font-mono text-navy-50 bg-navy-800 px-2 py-1 rounded break-all">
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

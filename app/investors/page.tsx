import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { ArrowRight, Check, Shield, Eye, TrendingUp, Lock, X } from 'lucide-react'
import Link from 'next/link'

export default function ForInvestors() {
  return (
    <div className="min-h-screen bg-navy-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wider text-navy-500 mb-4">FOR INVESTORS</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 leading-tight text-balance">
              The judgment gap is the real problem.
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-navy-600 leading-relaxed">
              Platforms have opened access to deals. Anyone can join a syndicate, evaluate a fund, or review a startup pitch. But when the deck lands in front of you, what happens next?
            </p>
            <p className="mt-4 text-lg text-navy-600 leading-relaxed">
              Not because you lack capital. Not because you lack access. Because you're working without the pattern recognition that takes a decade and hundreds of investments to build.
            </p>
            <p className="mt-4 text-lg text-navy-900 font-medium leading-relaxed">
              Pegasus is that pattern recognition. Available now.
            </p>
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

      {/* Two Personas Section - Sarah above the fold */}
      <section className="py-20 lg:py-32 bg-card border-y border-navy-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance">
              Two kinds of investors. One platform.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Sarah Card - CIO / MFO */}
            <div className="bg-navy-900 rounded-2xl p-8 lg:p-10 text-navy-50">
              <p className="text-xs tracking-wider text-navy-400 mb-2">INSTITUTIONAL INVESTORS</p>
              <h3 className="font-serif text-2xl lg:text-3xl mb-4">Sarah, CIO</h3>
              <p className="text-sm text-navy-400 mb-6">Multi-Family Office</p>
              
              <p className="text-navy-200 leading-relaxed mb-6">
                You have analysts. You have tools. What you don't have is a single place where the institution's intelligence lives. Deals are evaluated in isolation. Decisions get made, then forgotten. When a partner leaves, their pattern recognition leaves with them.
              </p>
              
              <div className="bg-navy-800/50 rounded-lg p-5 border border-navy-700">
                <p className="text-sm text-navy-300 mb-3">The problem:</p>
                <p className="text-navy-100 font-medium">Input-constrained</p>
                <p className="text-sm text-navy-400 mt-1">
                  The funnel is fixed. The team is in place. What's missing is yield—a way to get more signal from the same volume.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-navy-700">
                <p className="text-sm text-navy-300 mb-3">Pegasus delivers:</p>
                <p className="text-navy-100 leading-relaxed">
                  The memory layer your firm has never had: every decision structured and searchable, every new deal scored against everything you've seen before, every analyst working from the same context. The institution gets smarter whether or not the team stays the same.
                </p>
              </div>
            </div>

            {/* Alex Card - Solo GP */}
            <div className="bg-card rounded-2xl p-8 lg:p-10 border-2 border-navy-200">
              <p className="text-xs tracking-wider text-navy-500 mb-2">INDIVIDUAL INVESTORS / SOLO GPS</p>
              <h3 className="font-serif text-2xl lg:text-3xl text-navy-950 mb-4">Alex, Solo GP</h3>
              <p className="text-sm text-navy-500 mb-6">Emerging Fund Manager</p>
              
              <p className="text-navy-600 leading-relaxed mb-6">
                You're running a $25M fund with no analyst bench. Twenty deals land in your inbox this week. You'll get to eight of them before the weekend, and you'll spend Sunday night building an IC memo from scratch on the two that matter.
              </p>
              
              <div className="bg-navy-100 rounded-lg p-5 border border-navy-200">
                <p className="text-sm text-navy-500 mb-3">The problem:</p>
                <p className="text-navy-900 font-medium">Output-constrained</p>
                <p className="text-sm text-navy-600 mt-1">
                  The deals are there. The capital is there. What's missing is bandwidth—the ability to evaluate more, faster, with the same rigor.
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-navy-200">
                <p className="text-sm text-navy-500 mb-3">Pegasus delivers:</p>
                <p className="text-navy-700 leading-relaxed">
                  A full analyst team on every deal, parallel coverage across every dimension that matters, and a brief ready before you finish your first read. Sunday nights are for other things now.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Table */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs tracking-wider text-navy-500 mb-4">WHAT CHANGES</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance">
              Before and after Pegasus
            </h2>
          </div>

          <div className="overflow-x-auto -mx-6 px-6">
            <div className="overflow-hidden rounded-xl border-2 border-navy-200 min-w-[480px]">
              <table className="w-full">
                <thead>
                  <tr className="bg-navy-100">
                    <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-navy-700"></th>
                    <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-navy-500">Before Pegasus</th>
                    <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-navy-900">After Pegasus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-200">
                  <tr className="bg-card">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700 font-medium">Hours per deal</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-500">6–8 hrs</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-900 font-medium">1–2 hrs</td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700 font-medium">IC prep time</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-500">4 hrs</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-900 font-medium">30 min</td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700 font-medium">Decision docs</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-500">Manual</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-900 font-medium">Automatic</td>
                  </tr>
                  <tr className="bg-card">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-700 font-medium">Memory</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-500">In heads</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-navy-900 font-medium">Searchable</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 10-Year Tax Section */}
      <section className="py-20 lg:py-32 bg-navy-900 text-navy-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wider text-navy-400 mb-4">THE 10-YEAR TAX</p>
            <h2 className="font-serif text-3xl lg:text-4xl leading-tight text-balance mb-8">
              Becoming a competent investor traditionally requires a decade of expensive mistakes.
            </h2>
            <p className="text-lg text-navy-300 leading-relaxed mb-6">
              Hundreds of thousands in "tuition" from failed investments. Pattern recognition that can only be earned through experience.
            </p>
            <p className="text-lg text-navy-100 leading-relaxed">
              Pegasus compresses that curve. Not by replacing your judgment, but by augmenting it with the patterns of investors who've seen what you haven't yet.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-card border-y border-navy-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-navy-100 border border-navy-200 flex items-center justify-center mb-4">
                <Eye className="w-6 h-6 text-navy-700" />
              </div>
              <h3 className="font-serif text-xl text-navy-950 mb-3">Transparency</h3>
              <p className="text-navy-600 leading-relaxed">
                Every brief shows its reasoning. You can always see how a conclusion was reached.
              </p>
            </div>

            <div className="flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-navy-100 border border-navy-200 flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-navy-700" />
              </div>
              <h3 className="font-serif text-xl text-navy-950 mb-3">Trust</h3>
              <p className="text-navy-600 leading-relaxed">
                Your documents and analysis are yours. Privacy-first infrastructure, not an afterthought.
              </p>
            </div>

            <div className="flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-navy-100 border border-navy-200 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-navy-700" />
              </div>
              <h3 className="font-serif text-xl text-navy-950 mb-3">Empowerment</h3>
              <p className="text-navy-600 leading-relaxed">
                The goal is a better investor, not a dependent one. Pegasus raises the floor on decision quality while you build your own instincts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance max-w-2xl mx-auto">
            Your next investment decision shouldn't require a weekend.
          </h2>
          <div className="mt-10 flex flex-col gap-4 items-center">
            <Button 
              asChild
              size="lg"
              className="bg-navy-900 text-navy-50 hover:bg-navy-800 font-medium px-8 w-full sm:w-auto"
            >
              <Link href="/waitlist">
                Join the waitlist
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 px-4 py-3 bg-card border border-navy-200 rounded-lg w-full sm:w-auto">
              <span className="text-sm text-navy-600">Or try it now:</span>
              <code className="text-xs sm:text-sm font-mono text-navy-900 bg-navy-100 px-2 py-1 rounded break-all">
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

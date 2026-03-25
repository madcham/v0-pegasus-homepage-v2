import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function ForFounders() {
  return (
    <div className="min-h-screen bg-navy-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wider text-navy-500 mb-4">FOR FOUNDERS</p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 leading-tight text-balance">
              Clarity is your strategy.
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-navy-600 leading-relaxed">
              Whether you're raising your next round, sharpening your positioning, or just trying to articulate what you're building and why. It starts with clarity.
            </p>
            
            {/* CTA */}
            <div className="mt-10">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 px-4 py-3 bg-card border border-navy-200 rounded-lg">
                <span className="text-sm text-navy-600">Forward your deck to:</span>
                <code className="text-xs sm:text-sm font-mono text-navy-900 bg-navy-100 px-2 py-1 rounded break-all">
                  analyze@in.getpegasus.ai
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Expensive Way to Learn */}
      <section className="py-20 lg:py-32 bg-card border-y border-navy-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wider text-navy-500 mb-4">THE EXPENSIVE WAY TO LEARN</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance">
              Most founders learn what investors think by getting rejected.
            </h2>
            <p className="mt-6 text-navy-600 leading-relaxed text-lg">
              You send the deck. You wait. You get a polite pass, or worse, silence. No feedback. No insight. No understanding of what actually caused the objection. Just another data point that something didn't land.
            </p>
            <p className="mt-4 text-navy-600 leading-relaxed text-lg">
              By the time you figure out the pattern, you've burned through introductions you can't get back.
            </p>
          </div>
        </div>
      </section>

      {/* See Your Own Blind Spots */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wider text-navy-500 mb-4">SEE YOUR OWN BLIND SPOTS</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance">
              What if you could see your pitch through investor eyes before you send it?
            </h2>
            <p className="mt-6 text-navy-600 leading-relaxed text-lg">
              Pegasus runs your deck through the same analyst panel that institutional investors use. You'll see exactly where the skepticism lands, what questions will come up in partner meetings, and which parts of your story need work.
            </p>
            <p className="mt-4 text-navy-600 leading-relaxed text-lg">
              Not so you can game the process. So you can enter it prepared.
            </p>
          </div>
        </div>
      </section>

      {/* Clarity Compounds */}
      <section className="py-20 lg:py-32 bg-navy-900 text-navy-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wider text-navy-400 mb-4">CLARITY COMPOUNDS</p>
            <h2 className="font-serif text-3xl lg:text-4xl leading-tight text-balance mb-8">
              The best founders iterate on clarity, not just product.
            </h2>
            <p className="text-lg text-navy-300 leading-relaxed mb-6">
              Every time you refine your pitch, you're also refining how you think about the business. The market sizing exercise isn't just for investors—it's for you. The competitive analysis isn't just defense—it's strategic input.
            </p>
            <p className="text-lg text-navy-100 leading-relaxed">
              Pegasus helps you do that work faster, with better feedback, so the clarity compounds instead of staying stuck.
            </p>
          </div>
        </div>
      </section>

      {/* NEW: Your Deck on the Other Side */}
      <section className="py-20 lg:py-32 bg-card border-y border-navy-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-wider text-navy-500 mb-4">THE OTHER SIDE OF THE TABLE</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance">
              Your deck analyzed by the same team that evaluates it on the other side.
            </h2>
            <p className="mt-6 text-navy-600 leading-relaxed text-lg">
              Pegasus runs your pitch through the same analyst panel that institutional investors use: team assessment, market structure, competitive positioning, traction benchmarks, terms review. You'll see where the narrative has friction, where a sharp mind would push back, and what questions you need to answer before anyone asks them.
            </p>
            <p className="mt-4 text-navy-900 leading-relaxed text-lg font-medium">
              Not so you can perform better for investors. So you know better. For yourself.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs tracking-wider text-navy-500 mb-4">HOW IT WORKS</p>
            <h2 className="font-serif text-3xl lg:text-4xl text-navy-950 leading-tight text-balance">
              Three steps. Real feedback.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-navy-900 text-navy-50 flex items-center justify-center font-serif text-lg mb-4">
                1
              </div>
              <h3 className="font-serif text-xl text-navy-950 mb-3">Send your deck</h3>
              <p className="text-navy-600 leading-relaxed">
                Forward your pitch deck to analyze@in.getpegasus.ai. No signup, no account creation. Just send it.
              </p>
            </div>

            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-navy-900 text-navy-50 flex items-center justify-center font-serif text-lg mb-4">
                2
              </div>
              <h3 className="font-serif text-xl text-navy-950 mb-3">Get your brief</h3>
              <p className="text-navy-600 leading-relaxed">
                Within minutes, receive a comprehensive analysis covering team, market, product, traction, competition, and positioning—the same dimensions investors evaluate.
              </p>
            </div>

            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-navy-900 text-navy-50 flex items-center justify-center font-serif text-lg mb-4">
                3
              </div>
              <h3 className="font-serif text-xl text-navy-950 mb-3">Iterate with clarity</h3>
              <p className="text-navy-600 leading-relaxed">
                Use the feedback to sharpen your narrative, address weak points, and prepare for the questions that will inevitably come. Then send the updated version.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-navy-950">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl lg:text-4xl text-navy-50 leading-tight text-balance max-w-2xl mx-auto">
            Know what investors will think before you walk in the room.
          </h2>
          <p className="mt-6 text-navy-300 text-lg max-w-xl mx-auto leading-relaxed">
            Forward your deck. Get clarity. Raise smarter.
          </p>
          <div className="mt-10 flex justify-center">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 bg-navy-900 border border-navy-700 rounded-lg w-full sm:w-auto max-w-md">
              <span className="text-sm text-navy-400">Send your deck to:</span>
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

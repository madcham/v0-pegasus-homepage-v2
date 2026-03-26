import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Lock, Shield, X, Check } from 'lucide-react'

export default function Privacy() {
  return (
    <div className="min-h-screen bg-navy-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 leading-tight text-balance">
            Privacy Policy
          </h1>
          <p className="mt-6 text-lg text-navy-600 leading-relaxed">
            Last updated: March 2026
          </p>
        </div>
      </section>

      {/* How We Handle Your Data Section */}
      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="bg-card border-2 border-navy-200 rounded-2xl p-8 lg:p-10">
            <h2 className="font-serif text-2xl lg:text-3xl text-navy-950 mb-6">
              How We Handle Your Data
            </h2>
            <p className="text-navy-600 leading-relaxed mb-8">
              Pegasus is built on API-only connections to AI providers. Here is exactly what that means for your data:
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-navy-100 border border-navy-200 flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-navy-700" />
                </div>
                <div>
                  <h3 className="font-medium text-navy-900 mb-1">API Processing</h3>
                  <p className="text-navy-600 leading-relaxed">
                    We connect to OpenAI, Anthropic, and Perplexity via their APIs. None of these providers train on API data by default. Your deal documents and investment data are never used to train AI models.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-navy-100 border border-navy-200 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-navy-700" />
                </div>
                <div>
                  <h3 className="font-medium text-navy-900 mb-1">Encryption</h3>
                  <p className="text-navy-600 leading-relaxed">
                    All data is encrypted in transit (TLS) and at rest (TDE).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-navy-100 border border-navy-200 flex items-center justify-center shrink-0">
                  <X className="w-5 h-5 text-navy-700" />
                </div>
                <div>
                  <h3 className="font-medium text-navy-900 mb-1">No selling</h3>
                  <p className="text-navy-600 leading-relaxed">
                    We do not sell or share your personal information with third parties.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-navy-100 border border-navy-200 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 text-navy-700" />
                </div>
                <div>
                  <h3 className="font-medium text-navy-900 mb-1">Your control</h3>
                  <p className="text-navy-600 leading-relaxed">
                    Request deletion of your data at any time by emailing{' '}
                    <a href="mailto:privacy@getpegasus.ai" className="text-navy-900 underline underline-offset-2">
                      privacy@getpegasus.ai
                    </a>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Text Placeholder */}
      <section className="py-16 bg-card border-t border-navy-200">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="prose prose-navy max-w-none">
            <h2 className="font-serif text-xl text-navy-950 mb-4">1. Information We Collect</h2>
            <p className="text-navy-600 leading-relaxed mb-6">
              We collect information you provide directly to us, including documents you upload for analysis, account information, and communications with us.
            </p>

            <h2 className="font-serif text-xl text-navy-950 mb-4">2. How We Use Your Information</h2>
            <p className="text-navy-600 leading-relaxed mb-6">
              We use the information we collect to provide, maintain, and improve our services, process transactions, send related information, and respond to your requests.
            </p>

            <h2 className="font-serif text-xl text-navy-950 mb-4">3. Information Sharing</h2>
            <p className="text-navy-600 leading-relaxed mb-6">
              We do not share your personal information with third parties except as described in this policy or with your consent.
            </p>

            <h2 className="font-serif text-xl text-navy-950 mb-4">4. Data Security</h2>
            <p className="text-navy-600 leading-relaxed mb-6">
              We take reasonable measures to help protect information about you from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction.
            </p>

            <h2 className="font-serif text-xl text-navy-950 mb-4">5. Contact Us</h2>
            <p className="text-navy-600 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:privacy@getpegasus.ai" className="text-navy-900 underline underline-offset-2">
                privacy@getpegasus.ai
              </a>.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

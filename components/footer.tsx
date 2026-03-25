import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-50">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <span className="font-serif text-xl sm:text-2xl tracking-tight">PEGASUS</span>
            <p className="mt-3 sm:mt-4 text-navy-300 text-xs sm:text-sm leading-relaxed max-w-md">
              The analyst who never forgets. Every company you evaluate strengthens every evaluation that follows.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs tracking-wider text-navy-400 mb-4">PRODUCT</h4>
            <ul className="space-y-3">
              <li><Link href="/founders" className="text-sm text-navy-200 hover:text-navy-50 transition-colors">For Founders</Link></li>
              <li><Link href="/investors" className="text-sm text-navy-200 hover:text-navy-50 transition-colors">For Investors</Link></li>
              <li><Link href="/pricing" className="text-sm text-navy-200 hover:text-navy-50 transition-colors">Pricing</Link></li>
              <li><Link href="/faq" className="text-sm text-navy-200 hover:text-navy-50 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-wider text-navy-400 mb-4">COMPANY</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-navy-200 hover:text-navy-50 transition-colors">About</Link></li>
              <li><Link href="/privacy" className="text-sm text-navy-200 hover:text-navy-50 transition-colors">Privacy</Link></li>
              <li><Link href="/terms" className="text-sm text-navy-200 hover:text-navy-50 transition-colors">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-navy-700">
          <p className="text-navy-400 text-xs">
            &copy; {new Date().getFullYear()} Pegasus. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

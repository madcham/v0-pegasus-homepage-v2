import { Check, AlertTriangle, Users, TrendingUp, Package, BarChart3 } from 'lucide-react'

export function PegasusBrief() {
  return (
    <div className="relative">
      {/* Brief card with slight rotation and shadow */}
      <div className="bg-card rounded-lg border-2 border-navy-200 shadow-2xl shadow-navy-900/10 overflow-hidden hover:shadow-3xl transition-shadow duration-300">
        {/* Header */}
        <div className="bg-navy-900 px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
              <span className="text-navy-50 font-serif text-xs sm:text-sm tracking-wider">PEGASUS BRIEF</span>
              <span className="text-navy-400 text-xs">on</span>
              <span className="text-navy-50 font-medium text-xs sm:text-sm">Salcit Technologies</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-500 text-[10px] sm:text-xs font-medium">
                <span className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-amber-500" />
                MIXED SIGNAL
              </span>
              <span className="text-navy-50 font-serif text-base sm:text-lg">6.4/10</span>
            </div>
          </div>
          <p className="text-navy-400 text-[10px] sm:text-xs mt-2">MARCH 09, 2026 • INVESTMENT MEMO</p>
        </div>

        {/* Score Summary Card */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-navy-200">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
            {/* Overall Score */}
            <div className="flex sm:flex-col items-center gap-3 sm:gap-0">
              <span className="text-4xl sm:text-5xl font-serif text-navy-900">6.4</span>
              <span className="text-xs text-navy-500 tracking-wider">/10</span>
              <span className="sm:mt-2 px-3 py-1 bg-amber-500/10 text-amber-600 text-xs font-medium rounded">
                CONDITIONAL
              </span>
            </div>

            {/* Dimension Scores */}
            <div className="flex-1 w-full">
              <p className="text-xs text-navy-500 tracking-wider mb-3">KEY DIMENSIONS</p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-navy-400" />
                  <span className="text-xs sm:text-sm text-navy-700">Team</span>
                  <span className="ml-auto font-serif text-sm sm:text-base text-navy-900">7.0</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-navy-400" />
                  <span className="text-xs sm:text-sm text-navy-700">Market</span>
                  <span className="ml-auto font-serif text-sm sm:text-base text-navy-900">8.0</span>
                </div>
                <div className="flex items-center gap-2">
                  <Package className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-navy-400" />
                  <span className="text-xs sm:text-sm text-navy-700">Product</span>
                  <span className="ml-auto font-serif text-sm sm:text-base text-navy-900">8.0</span>
                </div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-navy-400" />
                  <span className="text-xs sm:text-sm text-navy-700">Traction</span>
                  <span className="ml-auto font-serif text-sm sm:text-base text-navy-900">4.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Strengths and Concerns */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Strengths */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Check className="w-4 h-4 text-emerald-500" />
              <span className="text-xs text-navy-500 tracking-wider">KEY STRENGTHS</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                <span className="text-xs text-navy-700 leading-relaxed">CTO has direct domain expertise in signal processing from DRDO/TI/HP</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                <span className="text-xs text-navy-700 leading-relaxed">Respiratory diseases are 3rd leading cause of death globally</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                <span className="text-xs text-navy-700 leading-relaxed">Surpasses WHO gold standard with 8 clinical validations</span>
              </li>
            </ul>
          </div>

          {/* Concerns */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span className="text-xs text-navy-500 tracking-wider">KEY CONCERNS</span>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                <span className="text-xs text-navy-700 leading-relaxed">Revenue flat-lined at $111K despite 3+ years of operation</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                <span className="text-xs text-navy-700 leading-relaxed">TAM figures appear inflated without clear path to capture</span>
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                <span className="text-xs text-navy-700 leading-relaxed">350K assessments suggests poor unit economics</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Warning Signs */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-red-500/5 border-t border-navy-200">
          <p className="text-xs text-navy-500 tracking-wider mb-2">WARNING SIGNS</p>
          <p className="text-xs text-navy-700 leading-relaxed">
            Solution looking for problem - multiple use cases may indicate lack of focus. Conservative projections showing 10x growth from $111K to $1.56M in 18 months.
          </p>
        </div>

        {/* Questions to Answer */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-navy-200">
          <p className="text-xs text-navy-500 tracking-wider mb-3">QUESTIONS TO ANSWER</p>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="shrink-0 px-1.5 py-0.5 bg-red-500/10 text-red-500 text-[10px] font-medium rounded">MUST ANSWER</span>
              <span className="text-xs text-navy-700 leading-relaxed">Why has revenue remained flat at ~$111K despite 350K assessments?</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="shrink-0 px-1.5 py-0.5 bg-red-500/10 text-red-500 text-[10px] font-medium rounded">MUST ANSWER</span>
              <span className="text-xs text-navy-700 leading-relaxed">What specific FDA pathway and timeline are you pursuing?</span>
            </div>
          </div>
        </div>

        {/* Fade overlay at bottom */}
        <div className="h-16 bg-gradient-to-t from-card to-transparent" />
      </div>
    </div>
  )
}

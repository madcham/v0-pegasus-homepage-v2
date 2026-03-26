'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Search, ArrowRight } from 'lucide-react'

const categories = [
  { id: 'general', name: 'General' },
  { id: 'features', name: 'Features' },
  { id: 'access', name: 'Access & Pricing' },
  { id: 'integration', name: 'Integration' },
  { id: 'security', name: 'Security & Privacy' },
  { id: 'support', name: 'Support' },
]

const faqs = [
  // General
  {
    category: 'general',
    question: 'What is Pegasus?',
    answer: 'Pegasus is an investment analysis platform. Forward a pitch deck or fund document, and receive a comprehensive IC-ready brief within minutes. The platform learns from your decisions over time, building institutional memory that compounds with every evaluation.',
  },
  {
    category: 'general',
    question: 'Who is Pegasus for?',
    answer: 'Pegasus serves individual investors (angels, solo GPs, emerging fund managers) who need more coverage with less time, and institutional investors (family offices, RIAs, multi-family offices) who need shared memory and IC-grade infrastructure across teams.',
  },
  {
    category: 'general',
    question: 'Does Pegasus work for fund analysis, not just startup analysis?',
    answer: 'Yes. Pegasus runs a separate analyst panel for fund and LP deck review, covering GP track record, strategy coherence, portfolio attribution, performance against institutional benchmarks (Cambridge Associates), differentiation, and LP terms. The same depth as the startup panel, built for the other side of the table.',
  },
  // Features
  {
    category: 'features',
    question: 'What are Pegasus Briefs?',
    answer: 'A Pegasus Brief is a complete investment committee memo produced automatically from your uploaded document or forwarded email. It includes parallel analysis from specialist agents (team, market, product, traction, competition, terms), cross-referenced with live web research, synthesized into a verdict with a thesis match score. Format is structured in the tradition of Sequoia, Goldman, and Bridgewater investment memos.',
  },
  {
    category: 'features',
    question: 'How accurate is the AI analysis?',
    answer: 'Every claim in a brief is traceable. You can see the reasoning behind any conclusion. The platform cross-references document content against live web data through a dedicated research agent. Confidence indicators flag where data was sparse or where agent conclusions diverged.',
  },
  {
    category: 'features',
    question: 'What is the memory layer?',
    answer: 'Every decision you make in Pegasus, including passes, investments, and follow-ups, is captured and structured. Over time, the platform learns your thesis, your patterns, and your decision history. New deals are automatically scored against this context. The longer you use it, the more the analysis is calibrated to how you invest, not just how a generic investor would.',
  },
  {
    category: 'features',
    question: 'How many analysts are in the panel?',
    answer: 'Pegasus runs specialized agents in parallel: Team Analyst, Market Analyst, Product Analyst, Traction Analyst, Competition Analyst, and Terms Analyst. The IC Chair synthesizes all perspectives into a unified verdict. A dedicated Research Agent cross-references claims against live web data.',
  },
  // Access & Pricing
  {
    category: 'access',
    question: 'Is there a free option?',
    answer: 'Yes. The Email plan is free. Forward any deck to analyze@in.getpegasus.ai and get a full brief back with no account required. Usage limits apply. Early Access gives you three months of the Individual plan at no cost.',
  },
  {
    category: 'access',
    question: 'What makes the Individual plan worth $249/month?',
    answer: 'The brief is the same quality at every tier. What changes with Individual is memory. The platform starts tracking your decisions, calibrating to your thesis, and building the pattern recognition that makes every subsequent analysis more relevant. The first brief is valuable. The fiftieth is a different product.',
  },
  {
    category: 'access',
    question: 'What\'s in the Team plan?',
    answer: 'Team is built for firms where multiple people touch the same deal, decisions need to be documented for governance, and institutional memory is a real concern. If a partner left today, would the firm lose what they know? Team answers that question. Includes shared workspace, IC committee workflow, SSO, and dedicated support.',
  },
  {
    category: 'access',
    question: 'Can I switch plans?',
    answer: 'Yes, move between Email and Individual as needed. For Team setup and migration, contact us.',
  },
  // Integration
  {
    category: 'integration',
    question: 'How do I get started?',
    answer: 'Forward any deck to analyze@in.getpegasus.ai. No signup required. You\'ll receive a full IC brief in your inbox within minutes.',
  },
  {
    category: 'integration',
    question: 'What file formats are supported?',
    answer: 'PDF is the primary format. We also support common presentation formats. Forward the deck as an attachment to analyze@in.getpegasus.ai.',
  },
  {
    category: 'integration',
    question: 'Can Pegasus integrate with my existing workflow?',
    answer: 'For Team plan users, yes. Pegasus supports export in standard formats, API access for custom integrations, and is building connections to common CRM and deal management tools.',
  },
  // Security & Privacy
  {
    category: 'security',
    question: 'How does Pegasus handle my data?',
    answer: 'When you submit a document to Pegasus, it is processed via API connections to our AI providers: OpenAI, Anthropic, and Perplexity. Unlike consumer AI products, API usage means your data is never used to train AI models and is not retained by those providers after processing. Your documents remain yours. Full details at getpegasus.ai/privacy.',
  },
  // Support
  {
    category: 'support',
    question: 'How do I get help?',
    answer: 'Email support@getpegasus.ai for any questions. Team plan users have access to dedicated support and onboarding assistance.',
  },
  {
    category: 'support',
    question: 'Is my data secure?',
    answer: 'Privacy-first infrastructure. Your documents and analysis are yours. We do not train on your data or share it with other users. Enterprise-grade security for Team plan users.',
  },
]

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set())

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory = !activeCategory || faq.category === activeCategory
    const matchesSearch = !searchQuery || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleQuestion = (question: string) => {
    const newExpanded = new Set(expandedQuestions)
    if (newExpanded.has(question)) {
      newExpanded.delete(question)
    } else {
      newExpanded.add(question)
    }
    setExpandedQuestions(newExpanded)
  }

  return (
    <div className="min-h-screen bg-navy-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 leading-tight text-balance">
            Frequently asked questions
          </h1>
          <p className="mt-6 text-lg text-navy-600 leading-relaxed">
            Everything you need to know about Pegasus.
          </p>
          
          {/* Search */}
          <div className="mt-8 relative">
            <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-navy-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 sm:pl-12 pr-4 py-3 bg-card border border-navy-200 rounded-lg text-sm sm:text-base text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-navy-300 focus:border-transparent"
            />
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="pb-8">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap sm:justify-center sm:overflow-visible scrollbar-hide">
            <button
              onClick={() => setActiveCategory(null)}
              className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-full transition-colors whitespace-nowrap ${
                !activeCategory
                  ? 'bg-navy-900 text-navy-50'
                  : 'bg-navy-100 text-navy-700 hover:bg-navy-200'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-full transition-colors whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'bg-navy-900 text-navy-50'
                    : 'bg-navy-100 text-navy-700 hover:bg-navy-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-8 lg:py-12">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="space-y-4">
            {filteredFaqs.length === 0 ? (
              <p className="text-center text-navy-500 py-8">
                No questions found matching your search.
              </p>
            ) : (
              filteredFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-card border border-navy-200 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleQuestion(faq.question)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-navy-50 transition-colors"
                  >
                    <span className="font-medium text-navy-900 pr-4">{faq.question}</span>
                    <ChevronDown 
                      className={`w-5 h-5 text-navy-400 shrink-0 transition-transform ${
                        expandedQuestions.has(faq.question) ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  {expandedQuestions.has(faq.question) && (
                    <div className="px-6 pb-4">
                      <p className="text-navy-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 lg:py-20 bg-card border-t border-navy-200">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="font-serif text-2xl text-navy-950 mb-6 text-center">
            Still have questions?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link 
              href="/contact"
              className="flex items-center justify-between p-4 bg-navy-50 border border-navy-200 rounded-lg hover:bg-navy-100 transition-colors group"
            >
              <span className="text-navy-900 font-medium">Contact us</span>
              <ArrowRight className="w-4 h-4 text-navy-500 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/pricing"
              className="flex items-center justify-between p-4 bg-navy-50 border border-navy-200 rounded-lg hover:bg-navy-100 transition-colors group"
            >
              <span className="text-navy-900 font-medium">View pricing</span>
              <ArrowRight className="w-4 h-4 text-navy-500 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-navy-600 mb-4">Or try Pegasus right now:</p>
            <code className="text-xs sm:text-sm font-mono text-navy-900 bg-navy-100 px-3 py-2 rounded border border-navy-200 break-all">
              analyze@in.getpegasus.ai
            </code>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

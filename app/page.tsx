'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email) return

    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    localStorage.setItem('amaze_lead', JSON.stringify({ name, email, timestamp: new Date().toISOString() }))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const isFormValid = name.length > 0 && email.length > 0 && email.includes('@')

  const benefits = [
    {
      icon: '🧠',
      title: 'Reclaim Your Mental Bandwidth',
      description: 'Stop drowning in mental clutter. Clear the noise so you can focus on what actually moves the needle.'
    },
    {
      icon: '🎯',
      title: 'The "Hell Yes" Filter',
      description: 'Learn to say no to good opportunities so you can say hell yes to the great ones.'
    },
    {
      icon: '⚡',
      title: 'Execute with Deadly Precision',
      description: 'Transform confusion into crystal-clear action steps. No more second-guessing your decisions.'
    }
  ]

  const days = [
    { day: 1, title: 'Reality Check', description: 'Radical honesty about where you actually are vs. where you think you are.' },
    { day: 2, title: 'Non-Negotiables', description: 'Define what you will and won\'t accept—no exceptions.' },
    { day: 3, title: 'Energy Audit', description: 'Identify what fuels you vs. what drains you dry.' },
    { day: 4, title: 'Clear the Noise', description: 'Permission to say no without guilt or explanation.' },
    { day: 5, title: 'Vision Statement', description: 'Write who you\'re becoming in one powerful sentence.' },
    { day: 6, title: '90-Day Roadmap', description: 'Bridge the gap between vision and concrete action.' },
    { day: 7, title: 'Daily Clarity Practice', description: 'The 5-minute habit that compounds into mental freedom.' }
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      text: 'I was drowning in side projects. This guide helped me cut 80% of them and double my income.',
      role: 'Freelance Designer'
    },
    {
      name: 'Marcus Williams',
      text: 'Finally stopped saying yes to everything. My mental bandwidth is back.',
      role: 'Startup Founder'
    },
    {
      name: 'Emily Rodriguez',
      text: 'The "Hell Yes" filter changed everything. I feel like I have my life back.',
      role: 'Marketing Director'
    },
    {
      name: 'David Kim',
      text: 'Day 3 alone was worth it. Never realized how much energy I was leaking.',
      role: 'Software Engineer'
    },
    {
      name: 'Jessica Taylor',
      text: 'Simple, powerful, actually works. No fluff, just clarity.',
      role: 'Product Manager'
    }
  ]

  return (
    <div className="min-h-screen bg-black">
      {/* Enhanced gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900 via-violet-900 to-orange-900 opacity-50" />

      {/* Floating orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-purple-600/40 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-20 right-10 w-[500px] h-[500px] bg-orange-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 py-12 md:py-20">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-10 rounded-full bg-gradient-to-r from-purple-500/20 to-orange-500/20 border border-purple-400/30 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-purple-200 text-sm font-medium tracking-wide">FREE 7-DAY GUIDE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-4 leading-none tracking-tighter">
              <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-violet-500 bg-clip-text text-transparent drop-shadow-lg">
                7 DAYS
              </span>
            </h1>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-none tracking-tighter text-white">
              TO CLARITY
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              You don't lack ambition. You lack clarity. Get the free guide that <span className="text-orange-400 font-semibold">10,000+</span> people used to reclaim their mental bandwidth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
              <button
                onClick={() => document.getElementById('cta-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative px-10 py-5 rounded-full bg-gradient-to-r from-yellow-300 via-orange-400 to-orange-500 text-black font-bold text-lg shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all hover:scale-105 cursor-pointer"
              >
                <span className="relative z-10">Get the Free Guide</span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-400 to-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <a
                href="#whats-inside"
                className="px-10 py-5 rounded-full border-2 border-purple-400/50 text-purple-200 hover:bg-purple-500/20 hover:border-purple-400 transition-all cursor-pointer text-center font-medium"
              >
                See What's Inside
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-orange-500 border-3 border-black" />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span key={star} className="text-yellow-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-gray-400 text-sm">Loved by <span className="text-white font-semibold">10,000+</span> people</p>
              </div>
            </div>

            {/* Book mockup */}
            <div className="relative mx-auto w-64 md:w-80">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-orange-500/40 hover:scale-105 transition-transform duration-500 border-2 border-purple-500/30">
                <Image
                  src="/book-cover.png"
                  alt="7 Days to Clarity Book Cover"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 256px, 320px"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                Stop Drowning in <span className="text-orange-400">Noise</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Every day you say yes to everything is a day you say no to what matters.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {benefits.map((benefit, i) => (
                <div
                  key={i}
                  className="group relative bg-gradient-to-br from-purple-900/40 to-violet-900/40 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 hover:border-orange-500/50 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-purple-500/0 group-hover:from-orange-500/10 group-hover:to-purple-500/10 transition-all duration-300" />
                  <div className="relative z-10">
                    <div className="text-5xl mb-6">{benefit.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's Inside Section */}
        <section id="whats-inside" className="py-24 px-4 bg-gradient-to-b from-transparent to-black/50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                What's <span className="text-purple-400">Inside</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-6">
                7 days. One powerful exercise per day. Life-changing clarity.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-400/30">
                <span className="text-orange-300 text-sm font-medium">✨ Worksheets + daily prompts included</span>
              </div>
            </div>

            <div className="space-y-4">
              {days.map((item, i) => (
                <div
                  key={item.day}
                  className="group relative bg-gradient-to-r from-purple-900/30 to-violet-900/30 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 hover:border-orange-500/40 transition-all duration-300 cursor-pointer overflow-hidden"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex items-center gap-6">
                    <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-orange-500 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-purple-500/30">
                      {item.day}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                        Day {item.day}: {item.title}
                      </h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                    <div className="text-purple-500 group-hover:text-orange-400 transition-colors">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-center text-white mb-16 tracking-tight">
              What People <span className="text-yellow-400">Say</span>
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-br from-purple-900/40 to-violet-900/40 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/40 transition-all duration-300"
                >
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span key={star} className="text-yellow-400">★</span>
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-sm text-purple-400">{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Form Section */}
        <section id="cta-form" className="py-24 px-4">
          <div className="max-w-xl mx-auto">
            <div className="relative bg-gradient-to-br from-purple-900/60 to-violet-900/60 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Glow effect */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-black text-center text-white mb-4">
                  Get the <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">Free Guide</span>
                </h2>
                <p className="text-gray-300 text-center mb-8">
                  Join 10,000+ people who reclaimed their mental bandwidth.
                </p>

                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center border-2 border-green-500">
                      <span className="text-4xl text-green-400">✓</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">You're In!</h3>
                    <p className="text-gray-400">Check your inbox for Day 1.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-purple-200 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-4 rounded-xl bg-black/40 border border-purple-500/30 text-white placeholder-purple-400/50 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                        placeholder="Enter your first name"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-purple-200 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-4 rounded-xl bg-black/40 border border-purple-500/30 text-white placeholder-purple-400/50 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                        placeholder="you@example.com"
                        disabled={isSubmitting}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!isFormValid || isSubmitting}
                      className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                        isFormValid && !isSubmitting
                          ? 'bg-gradient-to-r from-green-400 to-green-500 text-black shadow-lg shadow-green-500/30 hover:shadow-green-500/50 cursor-pointer'
                          : 'bg-gradient-to-r from-yellow-200 to-yellow-300 text-black cursor-not-allowed opacity-70'
                      }`}
                    >
                      {isSubmitting ? 'Sending...' : isFormValid ? 'Get 7 Days to Clarity →' : 'Complete the form above'}
                    </button>
                    <p className="text-xs text-purple-300/60 text-center">
                      No spam. Unsubscribe anytime.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-purple-500/20">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-black text-white mb-2">Amaze Motivation</h3>
                <p className="text-gray-400">Clarity creates freedom.</p>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://www.youtube.com/@AmazeMotivation4u"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-purple-900/50 border border-purple-500/30 flex items-center justify-center hover:bg-purple-800/50 hover:border-purple-400/50 transition-all cursor-pointer"
                  aria-label="YouTube"
                >
                  <svg className="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61554270534544"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-purple-900/50 border border-purple-500/30 flex items-center justify-center hover:bg-purple-800/50 hover:border-purple-400/50 transition-all cursor-pointer"
                  aria-label="Facebook"
                >
                  <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/amaze_motivation/reels/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-purple-900/50 border border-purple-500/30 flex items-center justify-center hover:bg-purple-800/50 hover:border-purple-400/50 transition-all cursor-pointer"
                  aria-label="Instagram"
                >
                  <svg className="w-6 h-6 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-purple-500/20 text-center text-gray-500 text-sm">
              © 2026 Amaze Motivation. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

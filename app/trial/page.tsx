'use client'

import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function TrialPage() {
  const benefits = [
    'Full access to all features',
    'Up to 25 agents',
    'Pre-built agent library',
    'Visual workflow builder',
    'Real-time monitoring',
    'Email support',
    'No credit card required',
    'Cancel anytime',
  ]

  return (
    <main className="w-full min-h-screen pt-20 pb-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-slate-900 dark:text-white">
            Start Your
            <br />
            <span className="gradient-text">Free 14-Day Trial</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400">
            No credit card required. Full access to all features.
          </p>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-12"
        >
          <div className="card-glass p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              What's Included
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center">
                  <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-600 dark:text-slate-400">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Signup Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="card-glass p-8 border border-blue-200/30 dark:border-blue-900/30"
        >
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-slate-900/50 border border-white/20 dark:border-slate-800/20 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                placeholder="you@company.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Company Name
              </label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-slate-900/50 border border-white/20 dark:border-slate-800/20 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                placeholder="Your company"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                Use Case
              </label>
              <select
                className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-slate-900/50 border border-white/20 dark:border-slate-800/20 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
              >
                <option>Customer Support</option>
                <option>Financial Operations</option>
                <option>Content & Marketing</option>
                <option>IT Operations</option>
                <option>Other</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 group"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-sm text-slate-600 dark:text-slate-400 text-center">
              By signing up, you agree to our{' '}
              <Link href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                Privacy Policy
              </Link>
            </p>
          </form>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Trusted by enterprise teams worldwide
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <span className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-sm font-medium">
              SOC2 Type II
            </span>
            <span className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-sm font-medium">
              ISO 27001
            </span>
            <span className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-sm font-medium">
              GDPR Compliant
            </span>
          </div>
        </motion.div>
      </div>
    </main>
  )
}

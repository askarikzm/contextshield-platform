'use client';

import React, { useState } from 'react';
import TopHeader from '@/components/TopHeader';
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function PlansPage() {
  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small communities',
      price: '999',
      features: [
        'Up to 100K API calls/month',
        'Text & Image moderation',
        'Basic analytics dashboard',
        'Email support',
        '99.9% uptime SLA',
        '5 team members'
      ],
      cta: 'Get Started',
      highlighted: false
    },
    {
      name: 'Professional',
      description: 'For growing platforms',
      price: '2999',
      features: [
        'Up to 10M API calls/month',
        'All moderation types (text, image, audio, video)',
        'Advanced analytics & dashboards',
        'Priority support',
        '99.95% uptime SLA',
        'Unlimited team members',
        'Custom policies',
        'Predictive analytics'
      ],
      cta: 'Start Free Trial',
      highlighted: true
    },
    {
      name: 'Enterprise',
      description: 'For large-scale operations',
      price: 'Custom',
      features: [
        'Unlimited API calls',
        'All features included',
        'Dedicated support team',
        '99.99% uptime SLA',
        'Custom integrations',
        'On-premises option',
        'Training & consulting',
        'SLA guarantees'
      ],
      cta: 'Contact Sales',
      highlighted: false
    }
  ];

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar activeItem="feed" onItemClick={() => {}} />
      <main className="flex-1 overflow-auto">
        <TopHeader />
        <div className="p-8 space-y-12">
          {/* Header */}
          <section className="text-center space-y-4">
            <h1 className="text-5xl font-bold text-white">Simple, Transparent Pricing</h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Choose the plan that fits your community size and moderation needs
            </p>
          </section>

          {/* Pricing Cards */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-xl border-2 p-8 space-y-6 transition-all ${
                  plan.highlighted
                    ? 'border-blue-500/50 bg-gradient-to-b from-blue-500/10 to-slate-800 shadow-lg shadow-blue-500/20'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 rounded-full text-xs font-medium text-white">
                    MOST POPULAR
                  </div>
                )}

                {/* Plan Name & Description */}
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  <p className="text-slate-400 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    {plan.price !== 'Custom' && <span className="text-4xl font-bold text-white">${plan.price}</span>}
                    {plan.price === 'Custom' && <span className="text-3xl font-bold text-white">Custom Pricing</span>}
                    {plan.price !== 'Custom' && <span className="text-slate-400">/month</span>}
                  </div>
                  <p className="text-xs text-slate-400">Billed annually</p>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${
                    plan.highlighted
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'border border-slate-700 bg-slate-900/50 hover:border-slate-600 hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Divider */}
                <div className="border-t border-slate-700" />

                {/* Features List */}
                <div className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* FAQ Section */}
          <section className="space-y-6 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-white text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {[
                {
                  q: 'Can I change plans anytime?',
                  a: 'Yes, upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.'
                },
                {
                  q: 'Do you offer a free trial?',
                  a: 'Yes! Professional and Enterprise plans include a 14-day free trial with full feature access.'
                },
                {
                  q: 'What about setup and implementation?',
                  a: 'Our team provides free onboarding for all plans. Enterprise customers get dedicated implementation support.'
                },
                {
                  q: 'Do you offer custom pricing for high-volume users?',
                  a: 'Absolutely! Contact our sales team for custom pricing options tailored to your specific needs.'
                }
              ].map((faq, idx) => (
                <FAQItem key={idx} question={faq.q} answer={faq.a} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  
  return (
    <button
      onClick={() => setOpen(!open)}
      className="w-full text-left rounded-lg border border-slate-700 bg-slate-800/50 p-6 hover:border-slate-600 transition-colors"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-white">{question}</h3>
        <span className={`transition-transform ${open ? 'rotate-180' : ''}`}>▼</span>
      </div>
      {open && <p className="text-slate-400 text-sm mt-4">{answer}</p>}
    </button>
  );
}


'use client';

import TopHeader from '@/components/TopHeader';
import Sidebar from '@/components/Sidebar';
import { CheckCircle, Zap, Shield, Brain, Lock, BarChart3 } from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'Multimodal AI',
      description: 'Understand context across text, images, audio, and video with transformer-based models',
      items: ['NLP Analysis', 'Vision Detection', 'Audio Processing', 'OCR & Meme Detection']
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Predictive Intelligence',
      description: 'Forecast escalation trends before toxic threads spiral out of control',
      items: ['Sequence Modeling', 'Thread Analysis', 'User Profiling', 'Risk Scoring']
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Real-Time Protection',
      description: 'Process millions of interactions daily with sub-50ms response times',
      items: ['High Throughput', 'Low Latency', 'Fault Tolerance', 'Auto-Scaling']
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Policy Compliance',
      description: 'Customize moderation rules for different regions and brand voices',
      items: ['Regional Customization', 'Multi-Language', 'Compliance Logging', 'Audit Trails']
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Analytics & Insights',
      description: 'Real-time dashboards and historical analytics for community health',
      items: ['Live Metrics', 'Trend Analysis', 'Health Scoring', 'Custom Reports']
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Explainability',
      description: 'Understand exactly why content was flagged with human-readable explanations',
      items: ['Decision Tree', 'Feature Attribution', 'Context Reference', 'Audit Ready']
    }
  ];

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar activeItem="feed" onItemClick={() => {}} />
      <main className="flex-1 overflow-auto">
        <TopHeader />
        <div className="p-8 space-y-16">
          {/* Hero Section */}
          <section className="space-y-4">
            <h1 className="text-5xl font-bold text-white">Platform Capabilities</h1>
            <p className="text-xl text-slate-400 max-w-2xl">
              Enterprise-grade content moderation with context-aware AI that adapts to your platform's unique needs
            </p>
          </section>

          {/* Features Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 hover:border-slate-600 transition-colors space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div className="text-blue-400">{feature.icon}</div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-slate-400">{feature.description}</p>
                </div>
                <div className="pt-4 space-y-2 border-t border-slate-700">
                  {feature.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Performance Metrics */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Performance at Scale</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { metric: 'Throughput', value: '100K', unit: 'req/sec', color: 'emerald' },
                { metric: 'Latency', value: '47', unit: 'ms', color: 'blue' },
                { metric: 'Accuracy', value: '99.8', unit: '%', color: 'purple' },
                { metric: 'Uptime', value: '99.97', unit: '%', color: 'pink' },
              ].map((perf, idx) => (
                <div
                  key={idx}
                  className={`rounded-lg border-2 border-${perf.color}-500/30 bg-${perf.color}-500/10 p-6 text-center`}
                >
                  <p className={`text-sm text-${perf.color}-400 uppercase font-medium`}>{perf.metric}</p>
                  <p className={`text-4xl font-bold text-${perf.color}-400 mt-2`}>{perf.value}</p>
                  <p className={`text-xs text-${perf.color}-400/70`}>{perf.unit}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Integration */}
          <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-12 space-y-6">
            <h2 className="text-3xl font-bold text-white">Easy Integration</h2>
            <p className="text-slate-400 text-lg">Start protecting your community in minutes</p>
            <div className="bg-slate-900/50 rounded-lg p-6 font-mono text-sm overflow-x-auto space-y-4">
              <div className="text-slate-300">
                <span className="text-slate-500">npm install contextshield-ai</span>
              </div>
              <div className="text-slate-300 space-y-2">
                <span className="text-slate-500"># Initialize the client</span>
                <div>
                  <span className="text-blue-400">const</span> <span className="text-slate-300">client</span> <span className="text-slate-500">=</span> <span className="text-blue-400">new</span> <span className="text-blue-400">ContextShield</span>
                  <span className="text-slate-500">(</span>
                </div>
                <div className="ml-4">
                  <span className="text-slate-300">apiKey: </span><span className="text-amber-400">process.env.CONTEXTSHIELD_API_KEY</span>
                </div>
                <div>
                  <span className="text-slate-500">);</span>
                </div>
              </div>
              <div className="text-slate-300 space-y-2">
                <span className="text-slate-500"># Analyze content</span>
                <div>
                  <span className="text-blue-400">const</span> <span className="text-slate-300">result</span> <span className="text-slate-500">=</span> <span className="text-blue-400">await</span> <span className="text-slate-300">client</span>
                  <span className="text-slate-500">.</span><span className="text-slate-300">analyzeContent</span>
                </div>
                <div className="ml-4">
                  <span className="text-slate-500">(params);</span>
                </div>
              </div>
            </div>
          </section>

          {/* Trust & Security */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Enterprise Trust</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: '🔐', title: 'SOC 2 Certified', desc: 'Enterprise-grade security and compliance' },
                { icon: '⚖️', title: 'GDPR Compliant', desc: 'Privacy-first architecture with data residency' },
                { icon: '📊', title: 'Auditable', desc: 'Complete audit trails and decision logs' },
              ].map((trust, idx) => (
                <div key={idx} className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 text-center space-y-3">
                  <div className="text-4xl">{trust.icon}</div>
                  <h3 className="font-semibold text-white">{trust.title}</h3>
                  <p className="text-sm text-slate-400">{trust.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import TopHeader from '@/components/TopHeader';
import LiveModerationFeed from '@/components/LiveModerationFeed';
import EscalationChart from '@/components/EscalationChart';
import CommunityHealthScore from '@/components/CommunityHealthScore';
import SensitivityPanel from '@/components/SensitivityPanel';
import MultimodalStatusBar from '@/components/MultimodalStatusBar';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Brain, BarChart3, Lock, Zap } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState('feed');

  const stats = [
    { label: 'Content Analyzed', value: '2.4B+', change: '+12.5%', icon: <Shield className="w-5 h-5" /> },
    { label: 'Threat Detection', value: '99.8%', change: '+0.3%', icon: <Brain className="w-5 h-5" /> },
    { label: 'Response Time', value: '47ms', change: '-8.2%', icon: <Zap className="w-5 h-5" /> },
    { label: 'Active Policies', value: '847', change: '+24', icon: <Lock className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-900">
      {/* Ambient radial glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[20%] w-[40vw] h-[40vw] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-10%] right-[10%] w-[35vw] h-[35vw] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(147,51,234,0.05) 0%, transparent 70%)' }} />
      </div>

      {/* Sidebar */}
      <div className="relative z-10 h-full">
        <Sidebar activeItem={activeNav} onItemClick={setActiveNav} />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopHeader />

        {/* Scrollable content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8 space-y-8 max-w-7xl mx-auto">
            {/* Hero Section */}
            <section className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-8 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10" />
              <div className="relative z-10 grid lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-400 text-xs font-medium rounded-full border border-blue-500/30">
                    Protect Unafraid
                  </span>
                  <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                    Enterprise Content Moderation, Reimagined
                  </h1>
                  <p className="text-lg text-slate-300">
                    Protect 3B+ interactions daily with predictive AI that understands context. Real-time threat detection across text, images, audio, and video.
                  </p>
                  <div className="flex gap-4 pt-4">
                    <Link
                      href="/modules"
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium text-white flex items-center gap-2 transition-colors"
                    >
                      Explore Modules <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/dashboard"
                      className="px-6 py-3 border border-slate-600 hover:border-slate-500 rounded-lg font-medium text-slate-300 hover:text-white transition-colors"
                    >
                      Full Dashboard
                    </Link>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <div className="relative h-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl opacity-10 blur-3xl" />
                    <div className="relative rounded-xl border border-slate-700 bg-slate-800/50 p-6 space-y-3">
                      <div className="h-32 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-16 h-16 text-slate-600" />
                      </div>
                      <p className="text-sm text-slate-400">Real-time threat landscape</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Stats Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="rounded-lg border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm hover:border-slate-600 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <p className="text-sm text-slate-400">{stat.label}</p>
                      <p className="text-3xl font-bold text-white">{stat.value}</p>
                    </div>
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">{stat.icon}</div>
                  </div>
                  <p className="text-xs text-green-400 mt-4">↑ {stat.change}</p>
                </motion.div>
              ))}
            </section>

            {/* Main Dashboard Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Live Feed */}
              <div className="lg:col-span-2">
                <div className="rounded-xl border border-slate-700 bg-slate-800/50 overflow-hidden">
                  <div className="p-6 border-b border-slate-700">
                    <h2 className="text-lg font-semibold text-white">Live Moderation Feed</h2>
                  </div>
                  <div className="p-4">
                    <LiveModerationFeed />
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Community Health */}
                <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Health Score</h2>
                  <div className="relative h-64 flex items-center justify-center">
                    <CommunityHealthScore score={74} />
                  </div>
                </div>

                {/* Escalation Chart */}
                <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
                  <h2 className="text-lg font-semibold text-white mb-4">Escalation Trend</h2>
                  <EscalationChart />
                </div>
              </div>
            </section>

            {/* Sensitivity Panel */}
            <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Dynamic Sensitivity Controls</h2>
              <SensitivityPanel />
            </section>

            {/* Multimodal Status */}
            <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Multimodal Processing Status</h2>
              <MultimodalStatusBar />
            </section>

            {/* Module Categories */}
            <section className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">20 Specialized Modules</h2>
                <p className="text-slate-400">Explore all specialized components of ContextShield AI</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <ModuleCard
                  title="🏗️ Foundation & Infrastructure"
                  description="Content ingestion, adapters, and state management"
                  href="/modules"
                  color="from-blue-700"
                />
                <ModuleCard
                  title="🧠 Multimodal AI Engine"
                  description="NLP, vision, OCR, and audio processing"
                  href="/modules"
                  color="from-purple-700"
                />
                <ModuleCard
                  title="🕸️ Context & Intelligence"
                  description="Thread context, profiling, and escalation prediction"
                  href="/modules"
                  color="from-cyan-700"
                />
                <ModuleCard
                  title="🎨 Brand & Policy"
                  description="Policy engines and regional customization"
                  href="/modules"
                  color="from-emerald-700"
                />
                <ModuleCard
                  title="⚖️ Decision & Governance"
                  description="Decision routing, explainability, and de-escalation"
                  href="/modules"
                  color="from-amber-700"
                />
                <ModuleCard
                  title="📊 Analytics & Admin UI"
                  description="Dashboards, monitoring, and compliance logging"
                  href="/modules"
                  color="from-rose-700"
                />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModuleCard({
  title,
  description,
  href,
  color,
}: {
  title: string;
  description: string;
  href: string;
  color: string;
}) {
  return (
    <Link href={href}>
      <div className={`rounded-xl border border-slate-700 bg-gradient-to-br ${color} to-slate-800 p-6 hover:border-slate-600 transition-all cursor-pointer group h-full`}>
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">{title}</h3>
        <p className="text-sm text-slate-300 mb-4">{description}</p>
        <div className="flex items-center gap-2 text-blue-400 text-sm font-medium group-hover:gap-3 transition-all">
          View <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}

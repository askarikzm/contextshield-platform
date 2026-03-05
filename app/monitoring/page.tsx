'use client';

import TopHeader from '@/components/TopHeader';
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function MonitoringPage() {
  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar activeItem="feed" onItemClick={() => {}} />
      <main className="flex-1 overflow-auto">
        <TopHeader />
        <div className="p-8 space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white">Live Monitoring & Analytics</h1>
            <p className="text-slate-400 mt-2">Real-time streams, threat detection, and escalation tracking</p>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Stream Cards */}
            {[
              { title: 'Critical Alerts', count: '124', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
              { title: 'Active Threats', count: '847', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
              { title: 'Flagged Content', count: '12.4K', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
              { title: 'User Actions', count: '2.4M', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
            ].map((card, idx) => (
              <div key={idx} className={`rounded-xl border ${card.color} backdrop-blur-sm p-6`}>
                <p className="text-sm font-medium opacity-75 mb-2">{card.title}</p>
                <p className="text-3xl font-bold">{card.count}</p>
              </div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureCard
              title="Live Threat Streams"
              description="Real-time analysis of emerging threats across all monitored platforms"
              items={['Platform Detection', 'Threat Classification', 'Escalation Scoring', 'Archive & Replay']}
            />
            <FeatureCard
              title="Analytics Dashboard"
              description="Comprehensive metrics and trend analysis for community health"
              items={['Health Scoring', 'Trend Analysis', 'Anomaly Detection', 'Audit Logs']}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ title, description, items }: { title: string; description: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
        <p className="text-slate-400">{description}</p>
      </div>
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-slate-300">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

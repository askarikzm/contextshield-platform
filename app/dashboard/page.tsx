'use client';

import TopHeader from '@/components/TopHeader';
import Sidebar from '@/components/Sidebar';
import CommunityHealthScore from '@/components/CommunityHealthScore';
import EscalationChart from '@/components/EscalationChart';
import LiveModerationFeed from '@/components/LiveModerationFeed';
import MultimodalStatusBar from '@/components/MultimodalStatusBar';
import SensitivityPanel from '@/components/SensitivityPanel';
import { AlertCircle, TrendingUp, Users, Activity } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar activeItem="dashboard" onItemClick={() => {}} />
      <main className="flex-1 overflow-auto">
        <TopHeader />
        <div className="p-8 space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white">Community Health Dashboard</h1>
            <p className="text-slate-400 mt-2">Real-time moderation intelligence and threat detection</p>
          </div>

          {/* KPI Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard
              label="Critical Threats"
              value="124"
              change="+8"
              icon={<AlertCircle className="w-5 h-5" />}
              trend="up"
              bgColor="from-red-500/10 to-red-500/5"
              borderColor="border-red-500/20"
            />
            <KPICard
              label="Escalation Rate"
              value="3.2%"
              change="-0.8%"
              icon={<TrendingUp className="w-5 h-5" />}
              trend="down"
              bgColor="from-amber-500/10 to-amber-500/5"
              borderColor="border-amber-500/20"
            />
            <KPICard
              label="Active Users"
              value="847.2K"
              change="+12.4K"
              icon={<Users className="w-5 h-5" />}
              trend="up"
              bgColor="from-emerald-500/10 to-emerald-500/5"
              borderColor="border-emerald-500/20"
            />
            <KPICard
              label="Module Health"
              value="99.8%"
              change="+0.1%"
              icon={<Activity className="w-5 h-5" />}
              trend="up"
              bgColor="from-blue-500/10 to-blue-500/5"
              borderColor="border-blue-500/20"
            />
          </section>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Community Health */}
              <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Community Health Evolution</h2>
                <CommunityHealthScore />
              </div>

              {/* Escalation Trends */}
              <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Escalation Trends</h2>
                <EscalationChart />
              </div>

              {/* Multimodal Status */}
              <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Multimodal Processing Status</h2>
                <MultimodalStatusBar />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Sensitivity Panel */}
              <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
                <h2 className="text-lg font-semibold text-white mb-6">Dynamic Sensitivity Controls</h2>
                <SensitivityPanel />
              </div>

              {/* Top Alerts */}
              <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 space-y-4">
                <h3 className="text-lg font-semibold text-white">Top Alerts</h3>
                <AlertItem severity="critical" title="Coordinated Harassment Campaign" count="2.4K" />
                <AlertItem severity="high" title="NSFW Content Surge" count="456" />
                <AlertItem severity="medium" title="Misinformation Cluster" count="892" />
                <AlertItem severity="low" title="Policy Violation Trend" count="234" />
              </div>
            </div>
          </div>

          {/* Live Moderation Feed */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Live Moderation Feed</h2>
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
              <LiveModerationFeed />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function KPICard({
  label,
  value,
  change,
  icon,
  trend,
  bgColor,
  borderColor,
}: {
  label: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  trend: 'up' | 'down';
  bgColor: string;
  borderColor: string;
}) {
  return (
    <div className={`rounded-lg border ${borderColor} bg-gradient-to-br ${bgColor} backdrop-blur-sm p-6 hover:border-slate-600/50 transition-colors`}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-slate-400">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className="p-2 bg-slate-700/50 rounded-lg text-slate-400">{icon}</div>
      </div>
      <p className={`text-xs mt-4 ${trend === 'up' ? 'text-red-400' : 'text-emerald-400'}`}>
        {trend === 'up' ? '↑' : '↓'} {change}
      </p>
    </div>
  );
}

function AlertItem({
  severity,
  title,
  count,
}: {
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  count: string;
}) {
  const severityStyles = {
    critical: 'bg-red-500/10 text-red-400 border-red-500/20',
    high: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    low: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  };

  return (
    <div className={`rounded-lg border ${severityStyles[severity]} p-4 flex items-center justify-between`}>
      <div>
        <p className="font-medium text-sm">{title}</p>
        <p className="text-xs opacity-75 mt-1">{count} items flagged</p>
      </div>
      <span className="text-xs font-medium uppercase opacity-75">{severity}</span>
    </div>
  );
}

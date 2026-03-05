'use client';

import TopHeader from '@/components/TopHeader';
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
import { ArrowRight, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

export default function CompliancePage() {
  const logs = [
    {
      id: 1,
      timestamp: '2026-03-06 14:23:45',
      action: 'Content Flagged',
      module: 'NLP Toxicity',
      decision: 'Flag',
      status: 'completed',
      reason: 'Hate speech detected'
    },
    {
      id: 2,
      timestamp: '2026-03-06 14:22:12',
      action: 'Manual Override',
      module: 'Decision Router',
      decision: 'Allowed',
      status: 'completed',
      reason: 'False positive - Context misunderstood'
    },
    {
      id: 3,
      timestamp: '2026-03-06 14:20:33',
      action: 'Content Deleted',
      module: 'Auto De-escalation',
      decision: 'Delete',
      status: 'completed',
      reason: 'Targeted harassment confirmed'
    },
  ];

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar activeItem="data" onItemClick={() => {}} />
      <main className="flex-1 overflow-auto">
        <TopHeader />
        <div className="p-8 space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white">Audit & Compliance</h1>
            <p className="text-slate-400 mt-2">Immutable log of all AI decisions and human overrides</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { label: 'Total Decisions', value: '847.2K', icon: '✓' },
              { label: 'Human Overrides', value: '12.4K', icon: '→' },
              { label: 'False Positives', value: '0.12%', icon: '✗' },
            ].map((stat, idx) => (
              <div key={idx} className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['All', 'Flagged', 'Deleted', 'Allowed', 'Overridden'].map((filter, idx) => (
              <button
                key={idx}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  idx === 0
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Audit Log Table */}
          <div className="rounded-xl border border-slate-700 bg-slate-800/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700 bg-slate-900/50">
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase">Timestamp</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase">Action</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase">Module</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase">Decision</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase">Reason</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.id} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-300">{log.timestamp}</td>
                      <td className="px-6 py-4 text-sm text-slate-300">{log.action}</td>
                      <td className="px-6 py-4 text-sm text-slate-300">{log.module}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          log.decision === 'Flag' ? 'bg-amber-500/20 text-amber-400' :
                          log.decision === 'Delete' ? 'bg-red-500/20 text-red-400' :
                          'bg-emerald-500/20 text-emerald-400'
                        }`}>
                          {log.decision}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-400">{log.reason}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-flex items-center gap-1 text-emerald-400">
                          <CheckCircle className="w-4 h-4" />
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Export Options */}
          <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 space-y-4">
            <h3 className="text-lg font-semibold text-white">Export Options</h3>
            <div className="flex gap-4">
              <button className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-600 transition-colors">
                Export as CSV
              </button>
              <button className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-600 transition-colors">
                Export as JSON
              </button>
              <button className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-600 transition-colors">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

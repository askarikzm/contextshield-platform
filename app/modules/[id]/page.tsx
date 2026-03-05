'use client';

import TopHeader from '@/components/TopHeader';
import Sidebar from '@/components/Sidebar';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const moduleDetails: Record<number, any> = {
  1: {
    title: 'Content Ingestion Gateway',
    category: 'Foundation & Core Infrastructure',
    icon: '🚀',
    description: 'Handles the entry point for all content. It normalizes diverse data formats (text, raw image bytes, video URLs) into a standard "Moderation Request" object.',
    features: [
      'Multi-format input normalization',
      'Real-time content ingestion',
      'Format validation and conversion',
      'Metadata enrichment',
      'High-throughput processing'
    ],
    technologies: ['Apache Kafka', 'Protocol Buffers', 'S3/blob storage'],
    metrics: {
      throughput: '100K req/sec',
      latency: '< 100ms',
      accuracy: '99.9%'
    }
  },
  2: {
    title: 'Multi-Platform Adapter Layer',
    category: 'Foundation & Core Infrastructure',
    icon: '🔗',
    description: 'A set of pre-built connectors for Twitter, Facebook, Reddit, and Discord. It maps platform-specific metadata (e.g., Reddit "Subreddit" vs. Discord "Channel") to our internal **OrgID** system.',
    features: [
      'Twitter API integration',
      'Facebook Graph API',
      'Reddit API connectors',
      'Discord bot integration',
      'Metadata normalization',
      'Rate limit handling'
    ],
    technologies: ['REST APIs', 'GraphQL', 'OAuth 2.0', 'Webhook handlers'],
    metrics: {
      platforms: '4+',
      uptime: '99.95%',
      adapters: '847'
    }
  },
  3: {
    title: 'State & Cache Manager',
    category: 'Foundation & Core Infrastructure',
    icon: '⚡',
    description: 'Leverages Redis to track active "hot" threads and user sessions. This allows the AI to access the last 10 messages of a conversation in milliseconds without hitting the primary database.',
    features: [
      'Redis cluster management',
      'Thread state persistence',
      'User session tracking',
      'Real-time cache invalidation',
      'TTL-based expiration',
      'Distributed locking'
    ],
    technologies: ['Redis', 'Redis Cluster', 'Redlock', 'LUA scripting'],
    metrics: {
      latency: '< 1ms',
      throughput: '500K ops/sec',
      hitRate: '94.2%'
    }
  }
};

export default function ModuleDetailPage({ params }: { params: { id: string } }) {
  const moduleId = parseInt(params.id);
  const module = moduleDetails[moduleId] || moduleDetails[1];

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar activeItem="modules" onItemClick={() => {}} />
      <main className="flex-1 overflow-auto">
        <TopHeader />
        <div className="p-8 space-y-8 max-w-5xl mx-auto">
          {/* Back Button */}
          <Link href="/modules" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Modules
          </Link>

          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <span className="text-5xl">{module.icon}</span>
              <div className="flex-1">
                <div className="text-sm font-medium text-blue-400 mb-2">Module {moduleId}</div>
                <h1 className="text-4xl font-bold text-white mb-2">{module.title}</h1>
                <p className="text-lg text-slate-300">{module.description}</p>
              </div>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-3 gap-4">
            {Object.entries(module.metrics).map(([key, value]: [string, any]) => (
              <div key={key} className="rounded-lg border border-slate-700 bg-slate-800/50 p-4">
                <p className="text-xs text-slate-400 uppercase mb-1">{key}</p>
                <p className="text-2xl font-bold text-white">{String(value)}</p>
              </div>
            ))}
          </div>

          {/* Features */}
          <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 space-y-6">
            <h2 className="text-2xl font-bold text-white">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {module.features.map((feature: string, idx: number) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-bold">
                    ✓
                  </div>
                  <p className="text-slate-300">{feature}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technologies */}
          <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 space-y-6">
            <h2 className="text-2xl font-bold text-white">Technology Stack</h2>
            <div className="flex flex-wrap gap-3">
              {module.technologies.map((tech: string, idx: number) => (
                <span key={idx} className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Integration */}
          <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 space-y-6">
            <h2 className="text-2xl font-bold text-white">Integration</h2>
            <div className="bg-slate-900/50 rounded-lg p-6 font-mono text-sm text-slate-400 overflow-x-auto">
              <p className="text-slate-300 mb-4"># Example integration code</p>
              <p>const {'{'}module{'}'}Module = ContextShield.loadModule('module-{moduleId}');</p>
              <p className="mt-2">await module.initialize();</p>
              <p className="mt-2">const result = await module.process(content);</p>
            </div>
          </section>

          {/* Dependencies */}
          <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 space-y-6">
            <h2 className="text-2xl font-bold text-white">Module Dependencies</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Config Manager', status: 'active' },
                { name: 'Monitoring Service', status: 'active' },
                { name: 'Error Handler', status: 'active' },
                { name: 'Logging Handler', status: 'active' },
              ].map((dep, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-slate-700 bg-slate-900/50">
                  <span className="text-slate-300">{dep.name}</span>
                  <span className="text-xs px-2 py-1 rounded bg-emerald-500/20 text-emerald-400">{dep.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

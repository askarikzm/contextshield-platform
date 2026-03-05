'use client';

import TopHeader from '@/components/TopHeader';
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
import { ArrowRight, Code, Database, Brain, Shield, BarChart3 } from 'lucide-react';

const modules = [
  {
    id: 1,
    category: 'Foundation & Core Infrastructure',
    title: 'Content Ingestion Gateway',
    description: 'Handles the entry point for all content. Normalizes diverse data formats into standard Moderation Request objects.',
    icon: Shield,
    color: 'bg-blue-500/10 text-blue-400',
    borderColor: 'border-blue-500/20',
  },
  {
    id: 2,
    category: 'Foundation & Core Infrastructure',
    title: 'Multi-Platform Adapter Layer',
    description: 'Pre-built connectors for Twitter, Facebook, Reddit, and Discord with internal OrgID system mapping.',
    icon: Code,
    color: 'bg-blue-500/10 text-blue-400',
    borderColor: 'border-blue-500/20',
  },
  {
    id: 3,
    category: 'Foundation & Core Infrastructure',
    title: 'State & Cache Manager',
    description: 'Leverages Redis to track active threads and user sessions for millisecond access without hitting primary DB.',
    icon: Database,
    color: 'bg-blue-500/10 text-blue-400',
    borderColor: 'border-blue-500/20',
  },
  {
    id: 4,
    category: 'Multimodal AI Engine',
    title: 'NLP Toxicity Microservice',
    description: 'Core text analyzer using Transformer models for hate speech, harassment, and profanity detection.',
    icon: Brain,
    color: 'bg-purple-500/10 text-purple-400',
    borderColor: 'border-purple-500/20',
  },
  {
    id: 5,
    category: 'Multimodal AI Engine',
    title: 'Visual Perception Lab',
    description: 'Computer Vision module using OpenCV and pre-trained CNNs for NSFW, violence, and extremist symbol detection.',
    icon: Brain,
    color: 'bg-purple-500/10 text-purple-400',
    borderColor: 'border-purple-500/20',
  },
  {
    id: 6,
    category: 'Multimodal AI Engine',
    title: 'OCR & Meme Decoder',
    description: 'Extracts text from images and passes to NLP engine to catch screenshot-based toxicity and harmful memes.',
    icon: Code,
    color: 'bg-purple-500/10 text-purple-400',
    borderColor: 'border-purple-500/20',
  },
  {
    id: 7,
    category: 'Multimodal AI Engine',
    title: 'Audio-Visual Stream Processor',
    description: 'Uses Whisper for speech-to-text and frame-by-frame visual moderation on video/audio content.',
    icon: Brain,
    color: 'bg-purple-500/10 text-purple-400',
    borderColor: 'border-purple-500/20',
  },
  {
    id: 8,
    category: 'Context & Intelligence Layer',
    title: 'Thread Context Builder',
    description: 'Reconstructs conversation trees to understand parent-child relationships and post context.',
    icon: BarChart3,
    color: 'bg-cyan-500/10 text-cyan-400',
    borderColor: 'border-cyan-500/20',
  },
  {
    id: 9,
    category: 'Context & Intelligence Layer',
    title: 'Behavioral Risk Profiler',
    description: 'Calculates User Trust Score by analyzing historical violations and flag frequency.',
    icon: Shield,
    color: 'bg-cyan-500/10 text-cyan-400',
    borderColor: 'border-cyan-500/20',
  },
  {
    id: 10,
    category: 'Context & Intelligence Layer',
    title: 'Predictive Escalation Engine',
    description: 'Uses sequence modeling to predict thread toxicity trends and trigger early warnings.',
    icon: Brain,
    color: 'bg-cyan-500/10 text-cyan-400',
    borderColor: 'border-cyan-500/20',
  },
  {
    id: 11,
    category: 'Context & Intelligence Layer',
    title: 'Semantic Sarcasm & Irony Detector',
    description: 'Specialized NLP layer identifying bad-faith sarcasm by comparing literal vs contextual meaning.',
    icon: Brain,
    color: 'bg-cyan-500/10 text-cyan-400',
    borderColor: 'border-cyan-500/20',
  },
  {
    id: 12,
    category: 'Brand & Policy Customization',
    title: 'Brand Voice Policy Engine',
    description: 'Translates brand settings into active thresholds for AI decision-making.',
    icon: Shield,
    color: 'bg-emerald-500/10 text-emerald-400',
    borderColor: 'border-emerald-500/20',
  },
  {
    id: 13,
    category: 'Brand & Policy Customization',
    title: 'Cultural & Regional Localizer',
    description: 'Adjusts moderation logic based on geography, with multi-language support.',
    icon: Code,
    color: 'bg-emerald-500/10 text-emerald-400',
    borderColor: 'border-emerald-500/20',
  },
  {
    id: 14,
    category: 'Brand & Policy Customization',
    title: 'Dynamic Sensitivity Controller',
    description: 'Real-time threshold adjustment and cluster-wide propagation without reboot.',
    icon: BarChart3,
    color: 'bg-emerald-500/10 text-emerald-400',
    borderColor: 'border-emerald-500/20',
  },
  {
    id: 15,
    category: 'Decision & Governance',
    title: 'Decision Matrix & Action Router',
    description: 'Final arbiter combining scores to decide: Allow, Flag, Shadow-ban, or Delete.',
    icon: Shield,
    color: 'bg-amber-500/10 text-amber-400',
    borderColor: 'border-amber-500/20',
  },
  {
    id: 16,
    category: 'Decision & Governance',
    title: 'XAI: Explainability Generator',
    description: 'Generates human-readable justifications for every flag decision.',
    icon: Brain,
    color: 'bg-amber-500/10 text-amber-400',
    borderColor: 'border-amber-500/20',
  },
  {
    id: 17,
    category: 'Decision & Governance',
    title: 'Auto-De-escalation Bot',
    description: 'Automatically posts Community Reminders or Fact-checks to cool down toxicity.',
    icon: Code,
    color: 'bg-amber-500/10 text-amber-400',
    borderColor: 'border-amber-500/20',
  },
  {
    id: 18,
    category: 'Analytics & Administrative UI',
    title: 'Community Health Dashboard',
    description: 'Real-time health metrics visualization with Explosion Risks and top violations.',
    icon: BarChart3,
    color: 'bg-rose-500/10 text-rose-400',
    borderColor: 'border-rose-500/20',
  },
  {
    id: 19,
    category: 'Analytics & Administrative UI',
    title: 'Live Moderation Feed',
    description: 'Real-time stream of High Risk items with one-click override for human moderators.',
    icon: Shield,
    color: 'bg-rose-500/10 text-rose-400',
    borderColor: 'border-rose-500/20',
  },
  {
    id: 20,
    category: 'Analytics & Administrative UI',
    title: 'Audit & Compliance Logger',
    description: 'Immutable log of every AI decision and human override for legal compliance.',
    icon: Code,
    color: 'bg-rose-500/10 text-rose-400',
    borderColor: 'border-rose-500/20',
  },
];

export default function ModulesPage() {
  const categories = [...new Set(modules.map((m) => m.category))];

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar activeItem="modules" onItemClick={() => {}} />
      <main className="flex-1 overflow-auto">
        <TopHeader />
        <div className="p-8 space-y-8">
          {/* Header */}
          <section className="space-y-2">
            <h1 className="text-4xl font-bold text-white">All 20 Modules</h1>
            <p className="text-slate-400">Explore the complete architecture for enterprise content moderation</p>
          </section>

          {/* Modules by Category */}
          {categories.map((category) => (
            <section key={category} className="space-y-4">
              <h2 className="text-xl font-semibold text-white pt-4 border-t border-slate-700">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {modules
                  .filter((m) => m.category === category)
                  .map((module) => {
                    const Icon = module.icon;
                    return (
                      <Link key={module.id} href={`/modules/${module.id}`}>
                        <div className={`rounded-xl border border-slate-700 bg-slate-800/50 p-6 hover:border-slate-600 hover:bg-slate-800 transition-all cursor-pointer group h-full flex flex-col`}>
                          <div className="flex items-start justify-between mb-4">
                            <div className={`${module.color} p-2 rounded-lg`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-xs px-2 py-1 rounded bg-slate-700/50 text-slate-300">Module {module.id}</span>
                          </div>
                          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">{module.title}</h3>
                          <p className="text-sm text-slate-400 flex-1">{module.description}</p>
                          <div className="flex items-center gap-2 text-blue-400 text-sm font-medium mt-4 group-hover:gap-3 transition-all">
                            View Details <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Image, Video, Mic, Cpu, ChevronDown } from 'lucide-react';

type PipelineStatus = 'active' | 'processing' | 'idle' | 'error';

interface Pipeline {
    id: string;
    label: string;
    Icon: React.ElementType;
    status: PipelineStatus;
    throughput: number;
    unit: string;
    latency: number;
}

const statusConfig: Record<PipelineStatus, { label: string; color: string; pulse: boolean }> = {
    active: { label: 'ACTIVE', color: '#22c55e', pulse: true },
    processing: { label: 'PROCESSING', color: '#00e5ff', pulse: true },
    idle: { label: 'IDLE', color: '#64748b', pulse: false },
    error: { label: 'ERROR', color: '#ef4444', pulse: true },
};

const PIPELINES: Pipeline[] = [
    { id: 'text', label: 'Text NLP', Icon: FileText, status: 'active', throughput: 2847, unit: 'msg/s', latency: 12 },
    { id: 'image', label: 'Vision CNN', Icon: Image, status: 'active', throughput: 340, unit: 'img/s', latency: 45 },
    { id: 'video', label: 'AV Stream', Icon: Video, status: 'processing', throughput: 12, unit: 'str', latency: 280 },
    { id: 'audio', label: 'Whisper STT', Icon: Mic, status: 'active', throughput: 88, unit: 'clip/s', latency: 67 },
];

function PipelineRow({ pipeline, index }: { pipeline: Pipeline; index: number }) {
    const cfg = statusConfig[pipeline.status];
    const Icon = pipeline.Icon;
    const [tp, setTp] = useState(pipeline.throughput);

    useEffect(() => {
        if (pipeline.status === 'idle') return;
        const interval = setInterval(() => {
            const jitter = Math.floor((Math.random() - 0.5) * pipeline.throughput * 0.05);
            setTp(prev => Math.max(0, prev + jitter));
        }, 1200);
        return () => clearInterval(interval);
    }, [pipeline.status, pipeline.throughput]);

    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="group flex items-center gap-3 px-4 py-3 transition-all"
            style={{
                borderBottom: '1px solid rgba(255,255,255,0.04)',
            }}
            whileHover={{ background: 'rgba(255,255,255,0.025)' }}
        >
            {/* Icon */}
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                    background: `${cfg.color}12`,
                    border: `1px solid ${cfg.color}25`,
                }}>
                <Icon size={14} style={{ color: cfg.color }} />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-200">{pipeline.label}</span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-md"
                        style={{ background: `${cfg.color}15`, color: cfg.color, border: `1px solid ${cfg.color}25` }}>
                        {cfg.label}
                    </span>
                </div>
                {/* Mini throughput bar */}
                <div className="mt-1.5 w-full h-1 rounded-full overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <motion.div
                        animate={{ width: `${Math.min(100, (tp / pipeline.throughput) * 100)}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{
                            background: `linear-gradient(to right, ${cfg.color}99, ${cfg.color})`,
                            boxShadow: `0 0 4px ${cfg.color}88`,
                        }}
                    />
                </div>
            </div>

            {/* Stats */}
            <div className="text-right shrink-0">
                <div className="text-xs font-mono font-bold text-white">{tp.toLocaleString()}</div>
                <div className="text-[9px] font-mono text-slate-500">{pipeline.unit}</div>
            </div>

            {/* Latency */}
            <div className="text-right shrink-0 w-12">
                <div className="text-[10px] font-mono text-slate-400">{pipeline.latency}ms</div>
                <div className="text-[9px] text-slate-600">latency</div>
            </div>

            {/* Pulse dot */}
            <div className="w-2 h-2 rounded-full shrink-0"
                style={{
                    background: cfg.color,
                    boxShadow: `0 0 6px ${cfg.color}`,
                    animation: cfg.pulse ? 'pulse-dot 1.5s ease-in-out infinite' : 'none',
                }}
            />
        </motion.div>
    );
}

export default function MultimodalStatusBar() {
    const [expanded, setExpanded] = useState(false);
    const totalThroughput = PIPELINES.reduce((s, p) => s + p.throughput, 0);
    const activePipelines = PIPELINES.filter(p => p.status === 'active' || p.status === 'processing').length;

    return (
        <div className="glass-card overflow-hidden">
            {/* Header */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-all"
                style={{ borderBottom: expanded ? '1px solid rgba(255,255,255,0.06)' : 'none' }}
            >
                <Cpu size={14} className="text-cyan-400 shrink-0" />
                <span className="text-xs font-bold text-white tracking-wide flex-1 text-left">MULTIMODAL PIPELINE STATUS</span>

                {/* Active count */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                        {PIPELINES.map(p => (
                            <div
                                key={p.id}
                                className="w-1.5 h-1.5 rounded-full"
                                style={{
                                    background: statusConfig[p.status].color,
                                    boxShadow: `0 0 4px ${statusConfig[p.status].color}`,
                                    animation: statusConfig[p.status].pulse ? 'pulse-dot 1.8s ease-in-out infinite' : 'none',
                                }}
                            />
                        ))}
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">{activePipelines}/{PIPELINES.length} active</span>
                    <span className="text-[10px] font-mono text-green-400">{totalThroughput.toLocaleString()} ops/s</span>
                    <ChevronDown
                        size={13}
                        className="text-slate-500 transition-transform"
                        style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    />
                </div>
            </button>

            {/* Expandable content */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        {PIPELINES.map((p, i) => (
                            <PipelineRow key={p.id} pipeline={p} index={i} />
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface HealthGaugeProps {
    score: number;
    label: string;
    description: string;
}

function CircularGauge({ score }: { score: number }) {
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const getColor = (s: number) => {
        if (s >= 75) return '#22c55e';
        if (s >= 50) return '#f59e0b';
        return '#ef4444';
    };

    const color = getColor(score);

    return (
        <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
            {/* Glow background */}
            <div className="absolute inset-0 rounded-full" style={{
                background: `radial-gradient(circle, ${color}15 0%, transparent 70%)`,
            }} />

            <svg width={140} height={140} className="transform -rotate-90">
                {/* Track */}
                <circle
                    cx={70} cy={70} r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth={8}
                />
                {/* Glow ring */}
                <circle
                    cx={70} cy={70} r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth={2}
                    opacity={0.15}
                    strokeDasharray={circumference}
                    strokeDashoffset={0}
                />
                {/* Progress */}
                <motion.circle
                    cx={70} cy={70} r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                    style={{ filter: `drop-shadow(0 0 6px ${color}) drop-shadow(0 0 12px ${color}88)` }}
                />
                {/* Tick marks */}
                {Array.from({ length: 20 }).map((_, i) => {
                    const angle = (i / 20) * 360 - 90;
                    const rad = (angle * Math.PI) / 180;
                    const x1 = 70 + 64 * Math.cos(rad);
                    const y1 = 70 + 64 * Math.sin(rad);
                    const x2 = 70 + 68 * Math.cos(rad);
                    const y2 = 70 + 68 * Math.sin(rad);
                    return (
                        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                            stroke="rgba(255,255,255,0.08)" strokeWidth={1.5}
                        />
                    );
                })}
            </svg>

            {/* Center value */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span
                    className="text-3xl font-black text-mono"
                    style={{ color, textShadow: `0 0 20px ${color}88` }}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    {score}
                </motion.span>
                <span className="text-[10px] text-slate-500 font-mono tracking-wider">/ 100</span>
            </div>
        </div>
    );
}

export default function CommunityHealthScore({ score = 74 }: { score?: number }) {
    const getStatus = (s: number) => {
        if (s >= 75) return { label: 'HEALTHY', color: '#22c55e', bg: 'rgba(34,197,94,0.08)', border: 'rgba(34,197,94,0.2)' };
        if (s >= 50) return { label: 'MODERATE', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)' };
        return { label: 'AT RISK', color: '#ef4444', bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.2)' };
    };
    const status = getStatus(score);

    const stats = [
        { label: 'Flags Today', value: '247', change: '+12%', up: true },
        { label: 'Auto-Removed', value: '89', change: '-4%', up: false },
        { label: 'Appeals', value: '31', change: '+7%', up: true },
    ];

    return (
        <div className="glass-card h-full flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <span className="text-xs font-bold text-white tracking-wide">COMMUNITY HEALTH</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full"
                    style={{ background: status.bg, border: `1px solid ${status.border}`, color: status.color }}>
                    {status.label}
                </span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center px-4 py-4 gap-4">
                <CircularGauge score={score} />

                <div className="w-full space-y-2">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex items-center justify-between px-3 py-2 rounded-lg"
                            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <span className="text-[11px] text-slate-400">{stat.label}</span>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-mono text-white">{stat.value}</span>
                                <span className="text-[10px] font-mono"
                                    style={{ color: stat.up ? '#f87171' : '#4ade80' }}>
                                    {stat.change}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

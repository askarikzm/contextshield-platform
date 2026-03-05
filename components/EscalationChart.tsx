'use client';

import { useState, useEffect } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart
} from 'recharts';
import { TrendingUp, AlertTriangle } from 'lucide-react';

const INITIAL_DATA = [
    { time: '00:00', score: 22, pred: 24 },
    { time: '02:00', score: 18, pred: 20 },
    { time: '04:00', score: 31, pred: 35 },
    { time: '06:00', score: 27, pred: 30 },
    { time: '08:00', score: 45, pred: 50 },
    { time: '10:00', score: 38, pred: 42 },
    { time: '12:00', score: 57, pred: 62 },
    { time: '14:00', score: 49, pred: 55 },
    { time: '16:00', score: 65, pred: 70 },
    { time: '18:00', score: 72, pred: 78 },
    { time: '20:00', score: 68, pred: 73 },
    { time: '22:00', score: 78, pred: 85 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="p-3 rounded-xl text-xs" style={{
                background: 'rgba(10,10,20,0.95)',
                border: '1px solid rgba(0,229,255,0.2)',
                boxShadow: '0 0 20px rgba(0,229,255,0.1)',
            }}>
                <p className="text-slate-400 font-mono mb-1">{label}</p>
                {payload.map((p: any, i: number) => (
                    <p key={i} style={{ color: p.color }} className="font-mono font-bold">
                        {p.name === 'score' ? 'Actual' : 'Predicted'}: {p.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export default function EscalationChart() {
    const [data, setData] = useState(INITIAL_DATA);
    const [alertLevel, setAlertLevel] = useState<'normal' | 'elevated' | 'critical'>('elevated');

    useEffect(() => {
        const maxScore = Math.max(...data.map(d => d.score));
        if (maxScore >= 80) setAlertLevel('critical');
        else if (maxScore >= 50) setAlertLevel('elevated');
        else setAlertLevel('normal');
    }, [data]);

    const alertConfig = {
        normal: { color: '#22c55e', label: 'STABLE', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.2)' },
        elevated: { color: '#f59e0b', label: 'ELEVATED', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.2)' },
        critical: { color: '#ef4444', label: 'CRITICAL', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.2)' },
    };
    const cfg = alertConfig[alertLevel];

    return (
        <div className="glass-card h-full flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-2">
                    <TrendingUp size={15} className="text-cyan-400" />
                    <span className="text-xs font-bold text-white tracking-wide">PREDICTIVE ESCALATION</span>
                </div>
                <div className="flex items-center gap-2">
                    <AlertTriangle size={12} style={{ color: cfg.color }} />
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full"
                        style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color }}>
                        {cfg.label}
                    </span>
                </div>
            </div>

            <div className="flex-1 px-2 py-4 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.25} />
                                <stop offset="95%" stopColor="#00e5ff" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                            </linearGradient>
                            <filter id="cyanGlow">
                                <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                                <feMerge>
                                    <feMergeNode in="blur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                        <CartesianGrid strokeDasharray="2 4" stroke="rgba(255,255,255,0.04)" vertical={false} />
                        <XAxis
                            dataKey="time"
                            tick={{ fill: '#475569', fontSize: 9, fontFamily: 'JetBrains Mono' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fill: '#475569', fontSize: 9, fontFamily: 'JetBrains Mono' }}
                            axisLine={false}
                            tickLine={false}
                            domain={[0, 100]}
                        />
                        <ReferenceLine y={70} stroke="rgba(245,158,11,0.3)" strokeDasharray="4 4" />
                        <ReferenceLine y={85} stroke="rgba(239,68,68,0.3)" strokeDasharray="4 4" />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="pred"
                            stroke="#7c3aed"
                            strokeWidth={1.5}
                            strokeDasharray="5 3"
                            fill="url(#purpleGrad)"
                            dot={false}
                        />
                        <Area
                            type="monotone"
                            dataKey="score"
                            stroke="#00e5ff"
                            strokeWidth={2}
                            fill="url(#cyanGrad)"
                            dot={false}
                            filter="url(#cyanGlow)"
                            style={{ filter: 'drop-shadow(0 0 4px rgba(0,229,255,0.8))' }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="px-5 pb-4 flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                    <div className="w-6 h-0.5" style={{ background: '#00e5ff', boxShadow: '0 0 6px rgba(0,229,255,0.8)' }} />
                    <span className="text-[10px] text-slate-500">Actual</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-6 h-0.5 border-b-2 border-dashed" style={{ borderColor: '#7c3aed' }} />
                    <span className="text-[10px] text-slate-500">Predicted</span>
                </div>
                <div className="ml-auto text-[10px] text-slate-600 font-mono">Last 24h · Auto-refresh 30s</div>
            </div>
        </div>
    );
}

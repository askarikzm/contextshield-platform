'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sliders, RefreshCw } from 'lucide-react';

interface SliderConfig {
    id: string;
    label: string;
    shortLabel: string;
    value: number;
    color: string;
    glowColor: string;
    description: string;
}

const DEFAULT_SLIDERS: SliderConfig[] = [
    {
        id: 'hate',
        label: 'Hate Speech',
        shortLabel: 'HATE',
        value: 82,
        color: '#ef4444',
        glowColor: 'rgba(239,68,68,0.6)',
        description: 'Detection threshold for targeted hate speech and slurs',
    },
    {
        id: 'profanity',
        label: 'Profanity',
        shortLabel: 'PROF',
        value: 55,
        color: '#f59e0b',
        glowColor: 'rgba(245,158,11,0.6)',
        description: 'Profanity and explicit language filter sensitivity',
    },
    {
        id: 'irony',
        label: 'Irony/Sarcasm',
        shortLabel: 'SARC',
        value: 70,
        color: '#a855f7',
        glowColor: 'rgba(168,85,247,0.6)',
        description: 'Bad-faith sarcasm and irony detection model weight',
    },
    {
        id: 'escalation',
        label: 'Escalation Risk',
        shortLabel: 'ESC',
        value: 90,
        color: '#00e5ff',
        glowColor: 'rgba(0,229,255,0.6)',
        description: 'Thread escalation prediction sensitivity',
    },
];

function VerticalSlider({
    config,
    onChange,
}: {
    config: SliderConfig;
    onChange: (id: string, value: number) => void;
}) {
    return (
        <div className="flex flex-col items-center gap-3 group">
            {/* Value badge */}
            <motion.div
                layout
                className="text-mono text-xs font-bold px-2 py-1 rounded-lg transition-all"
                style={{
                    color: config.color,
                    background: `${config.color}18`,
                    border: `1px solid ${config.color}35`,
                    boxShadow: `0 0 10px ${config.glowColor}40`,
                    minWidth: 40,
                    textAlign: 'center',
                }}
            >
                {config.value}%
            </motion.div>

            {/* Slider track wrapper */}
            <div className="relative flex flex-col items-center">
                {/* Track background */}
                <div className="relative w-5 h-36 rounded-full overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.06)' }}>
                    {/* Fill */}
                    <motion.div
                        className="absolute bottom-0 left-0 right-0 rounded-full"
                        animate={{ height: `${config.value}%` }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        style={{
                            background: `linear-gradient(to top, ${config.color}, ${config.color}88)`,
                            boxShadow: `0 0 12px ${config.glowColor}, 0 0 24px ${config.glowColor}66`,
                        }}
                    />
                    {/* Glow trail */}
                    <motion.div
                        className="absolute left-0 right-0 h-8 rounded-full blur-sm pointer-events-none"
                        animate={{ bottom: `calc(${config.value}% - 16px)` }}
                        transition={{ duration: 0.3 }}
                        style={{ background: `${config.color}40` }}
                    />
                </div>

                {/* HTML range slider (invisible, overlaid) */}
                <input
                    type="range"
                    min={0}
                    max={100}
                    value={config.value}
                    onChange={(e) => onChange(config.id, parseInt(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
                />
            </div>

            {/* Label */}
            <div className="text-center">
                <div className="text-[10px] font-mono font-bold tracking-widest" style={{ color: config.color }}>
                    {config.shortLabel}
                </div>
                <div className="text-[9px] text-slate-600 mt-0.5"
                    style={{ writingMode: 'horizontal-tb', maxWidth: 48, textAlign: 'center', lineHeight: 1.2 }}>
                    {config.label}
                </div>
            </div>
        </div>
    );
}

export default function SensitivityPanel() {
    const [sliders, setSliders] = useState<SliderConfig[]>(DEFAULT_SLIDERS);
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    const handleChange = (id: string, value: number) => {
        setSliders(prev => prev.map(s => s.id === id ? { ...s, value } : s));
    };

    const handleReset = () => {
        setSliders(DEFAULT_SLIDERS.map(s => ({ ...s })));
    };

    const hovered = sliders.find(s => s.id === hoveredId);

    return (
        <div className="glass-card h-full flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b"
                style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-2">
                    <Sliders size={15} className="text-cyan-400" />
                    <span className="text-xs font-bold text-white tracking-wide">LIVE SENSITIVITY DIAL</span>
                </div>
                <button
                    onClick={handleReset}
                    className="flex items-center gap-1 text-[10px] text-slate-500 hover:text-cyan-400 transition-colors font-mono"
                >
                    <RefreshCw size={10} />
                    RESET
                </button>
            </div>

            <div className="flex-1 flex flex-col justify-between px-4 py-5">
                {/* Sliders */}
                <div className="flex items-end justify-around gap-2">
                    {sliders.map((slider) => (
                        <div
                            key={slider.id}
                            onMouseEnter={() => setHoveredId(slider.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            <VerticalSlider config={slider} onChange={handleChange} />
                        </div>
                    ))}
                </div>

                {/* Info bar */}
                <div className="mt-4 p-3 rounded-xl min-h-[52px] transition-all"
                    style={{
                        background: 'rgba(255,255,255,0.025)',
                        border: '1px solid rgba(255,255,255,0.06)',
                    }}>
                    {hovered ? (
                        <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-1"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold" style={{ color: hovered.color }}>{hovered.label}</span>
                                <span className="text-xs font-mono font-bold" style={{ color: hovered.color }}>{hovered.value}%</span>
                            </div>
                            <p className="text-[10px] text-slate-500 leading-relaxed">{hovered.description}</p>
                        </motion.div>
                    ) : (
                        <p className="text-[10px] text-slate-600 text-center mt-2">Hover a slider to see details</p>
                    )}
                </div>

                {/* Warning */}
                {sliders.some(s => s.value > 90) && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] font-mono"
                        style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', color: '#f59e0b' }}
                    >
                        ⚠ High sensitivity may increase false positives
                    </motion.div>
                )}
            </div>
        </div>
    );
}

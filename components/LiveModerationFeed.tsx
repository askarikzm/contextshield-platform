'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, ShieldCheck, Clock, MoreVertical, Zap } from 'lucide-react';

type Decision = 'FLAGGED' | 'ALLOWED' | 'REVIEW';

interface FeedItem {
    id: string;
    avatar: string;
    username: string;
    platform: string;
    snippet: string;
    confidence: number;
    decision: Decision;
    category: string;
    time: string;
}

const platformColors: Record<string, string> = {
    Twitter: '#1d9bf0',
    Reddit: '#ff4500',
    Discord: '#5865f2',
    Facebook: '#1877f2',
    YouTube: '#ff0000',
};

const SEED_DATA: FeedItem[] = [
    { id: '1', avatar: 'AU', username: 'anon_user_2847', platform: 'Twitter', snippet: 'This kind of rhetoric has no place in...', confidence: 97, decision: 'FLAGGED', category: 'Hate Speech', time: 'now' },
    { id: '2', avatar: 'JD', username: 'john_doe_real', platform: 'Reddit', snippet: 'I completely agree with your perspective on the matter and...', confidence: 12, decision: 'ALLOWED', category: 'Neutral', time: '2s' },
    { id: '3', avatar: 'MK', username: 'mk_gamer99', platform: 'Discord', snippet: 'lmao you literally suck at this game just...', confidence: 63, decision: 'REVIEW', category: 'Harassment', time: '5s' },
    { id: '4', avatar: 'SX', username: 'spark_x_media', platform: 'Twitter', snippet: 'Check out this unbelievable footage from...', confidence: 82, decision: 'FLAGGED', category: 'NSFW', time: '8s' },
    { id: '5', avatar: 'LV', username: 'lv_fashion', platform: 'Facebook', snippet: 'Our new collection drops Friday! Stay tuned...', confidence: 5, decision: 'ALLOWED', category: 'Neutral', time: '11s' },
];

const NEW_ITEMS: Omit<FeedItem, 'id' | 'time'>[] = [
    { avatar: 'TR', username: 'toxic_ranter_91', platform: 'YouTube', snippet: 'Nobody asked for your opinion, you should just...', confidence: 91, decision: 'FLAGGED', category: 'Hate Speech' },
    { avatar: 'DC', username: 'daily_coder', platform: 'Discord', snippet: 'Great pull request! The implementation looks solid and...', confidence: 8, decision: 'ALLOWED', category: 'Neutral' },
    { avatar: 'XZ', username: 'x_zero_cool', platform: 'Reddit', snippet: 'Oh sure, "totally not racist" 🙄 we all know what you really...', confidence: 74, decision: 'REVIEW', category: 'Sarcasm/Irony' },
    { avatar: 'AB', username: 'anon_blast', platform: 'Twitter', snippet: 'These people need to be removed from society because...', confidence: 99, decision: 'FLAGGED', category: 'Extremism' },
    { avatar: 'MN', username: 'music_notes_88', platform: 'Facebook', snippet: 'Just released my new track! Hope you love it...', confidence: 3, decision: 'ALLOWED', category: 'Neutral' },
];

const decisionConfig = {
    FLAGGED: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)', Icon: ShieldAlert },
    ALLOWED: { color: '#22c55e', bg: 'rgba(34,197,94,0.08)', border: 'rgba(34,197,94,0.2)', Icon: ShieldCheck },
    REVIEW: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)', Icon: Clock },
};

function ConfidenceBadge({ value, decision }: { value: number; decision: Decision }) {
    const colors = decisionConfig[decision];
    return (
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full text-mono text-[10px] font-bold"
            style={{ background: colors.bg, border: `1px solid ${colors.border}`, color: colors.color }}>
            {value}%
        </div>
    );
}

export default function LiveModerationFeed() {
    const [items, setItems] = useState<FeedItem[]>(SEED_DATA);

    useEffect(() => {
        let idx = 0;
        const interval = setInterval(() => {
            const newBase = NEW_ITEMS[idx % NEW_ITEMS.length];
            const newItem: FeedItem = {
                ...newBase,
                id: `auto-${Date.now()}-${idx}`,
                time: 'now',
            };
            setItems(prev => {
                const updated = prev.map(item => ({ ...item, time: item.time === 'now' ? '1s' : item.time }));
                return [newItem, ...updated].slice(0, 12);
            });
            idx++;
        }, 2800);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="glass-card glow-red h-full flex flex-col overflow-hidden relative"
            style={{ border: '1px solid rgba(239,68,68,0.15)' }}>

            {/* Border beam */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <div className="absolute inset-[-2px] rounded-2xl" style={{
                    background: 'conic-gradient(from 0deg, transparent 0deg, rgba(239,68,68,0.4) 60deg, transparent 120deg)',
                    animation: 'border-beam 3s linear infinite',
                    opacity: 0.6,
                }} />
                <div className="absolute inset-[1px] rounded-2xl" style={{ background: 'rgba(5,5,5,0.95)' }} />
            </div>

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between px-5 py-4 border-b"
                style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse-dot"
                            style={{ boxShadow: '0 0 8px rgba(239,68,68,0.8)' }} />
                        <span className="text-xs font-bold text-white tracking-wide">LIVE MODERATION STREAM</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">· {items.length} items</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono"
                        style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#ef4444' }}>
                        <Zap size={9} />
                        REAL-TIME
                    </div>
                    <button className="text-slate-500 hover:text-slate-300 transition-colors">
                        <MoreVertical size={15} />
                    </button>
                </div>
            </div>

            {/* Feed */}
            <div className="relative z-10 flex-1 overflow-y-auto px-3 py-2 space-y-1">
                <AnimatePresence mode="popLayout">
                    {items.map((item) => {
                        const cfg = decisionConfig[item.decision];
                        const DecisionIcon = cfg.Icon;
                        return (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: -16, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                className="group flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer"
                                style={{
                                    background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                }}
                                whileHover={{
                                    background: 'rgba(255,255,255,0.05)',
                                    borderColor: 'rgba(255,255,255,0.1)',
                                    scale: 1.005,
                                }}
                            >
                                {/* Avatar */}
                                <div className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold text-white"
                                    style={{
                                        background: `linear-gradient(135deg, ${platformColors[item.platform] || '#555'}33, ${platformColors[item.platform] || '#555'}11)`,
                                        border: `1px solid ${platformColors[item.platform] || '#555'}33`,
                                    }}>
                                    {item.avatar}
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-xs font-semibold text-slate-200 truncate">{item.username}</span>
                                        <span className="text-[9px] px-1.5 py-0.5 rounded-md font-mono shrink-0"
                                            style={{
                                                background: `${platformColors[item.platform] || '#555'}22`,
                                                color: platformColors[item.platform] || '#aaa',
                                            }}>
                                            {item.platform}
                                        </span>
                                        <span className="text-[9px] text-slate-600 font-mono shrink-0">{item.time}</span>
                                    </div>
                                    <p className="text-[11px] text-slate-400 truncate">{item.snippet}</p>
                                    <span className="inline-block mt-1 text-[9px] px-1.5 py-0.5 rounded text-slate-500"
                                        style={{ background: 'rgba(255,255,255,0.04)' }}>
                                        {item.category}
                                    </span>
                                </div>

                                {/* Right */}
                                <div className="flex items-center gap-2 shrink-0">
                                    <ConfidenceBadge value={item.confidence} decision={item.decision} />
                                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold"
                                        style={{ background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color }}>
                                        <DecisionIcon size={10} />
                                        {item.decision}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
}

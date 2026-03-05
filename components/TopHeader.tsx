'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Search, User, Shield, ChevronDown, Wifi } from 'lucide-react';

export default function TopHeader() {
    const [platform, setPlatform] = useState('All Platforms');
    const platforms = ['All Platforms', 'Twitter/X', 'Reddit', 'Discord', 'Facebook', 'YouTube'];
    const [dropOpen, setDropOpen] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);

    return (
        <header className="flex items-center gap-4 px-6 py-3 border-b shrink-0"
            style={{
                background: 'rgba(255,255,255,0.015)',
                borderColor: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(20px)',
            }}>

            {/* Page title */}
            <div className="flex items-center gap-3 mr-4">
                <div>
                    <h1 className="text-sm font-bold text-white">Moderation Intelligence</h1>
                    <p className="text-[10px] text-slate-500 font-mono">Real-time · Context-Aware</p>
                </div>
            </div>

            {/* Platform selector */}
            <div className="relative">
                <button
                    onClick={() => setDropOpen(!dropOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-slate-300 transition-all"
                    style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                    }}
                >
                    <Wifi size={11} className="text-cyan-400" />
                    {platform}
                    <ChevronDown size={11} className="text-slate-500" style={{ transform: dropOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                </button>
                {dropOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-9 left-0 z-50 py-1 rounded-xl overflow-hidden min-w-[160px]"
                        style={{
                            background: 'rgba(10,10,20,0.97)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(20px)',
                        }}
                    >
                        {platforms.map((p) => (
                            <button
                                key={p}
                                onClick={() => { setPlatform(p); setDropOpen(false); }}
                                className="w-full text-left px-4 py-2 text-xs transition-all"
                                style={{
                                    color: platform === p ? '#00e5ff' : '#94a3b8',
                                    background: platform === p ? 'rgba(0,229,255,0.06)' : 'transparent',
                                }}
                                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
                                onMouseLeave={e => (e.currentTarget.style.background = platform === p ? 'rgba(0,229,255,0.06)' : 'transparent')}
                            >
                                {p}
                            </button>
                        ))}
                    </motion.div>
                )}
            </div>

            {/* Search */}
            <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 max-w-xs transition-all"
                style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${searchFocused ? 'rgba(0,229,255,0.3)' : 'rgba(255,255,255,0.07)'}`,
                    boxShadow: searchFocused ? '0 0 15px rgba(0,229,255,0.08)' : 'none',
                }}
            >
                <Search size={12} className="text-slate-500 shrink-0" />
                <input
                    type="text"
                    placeholder="Search content, users, flags..."
                    className="flex-1 text-xs text-slate-300 placeholder-slate-600 outline-none min-w-0"
                    style={{ background: 'transparent' }}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                />
            </div>

            <div className="ml-auto flex items-center gap-2">
                {/* Quick stats */}
                <div className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-mono"
                    style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse-dot" style={{ boxShadow: '0 0 6px rgba(239,68,68,0.8)' }} />
                    <span className="text-red-400">24 CRITICAL</span>
                </div>
                <div className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-mono"
                    style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" style={{ boxShadow: '0 0 6px rgba(34,197,94,0.7)' }} />
                    <span className="text-green-400">AI ACTIVE</span>
                </div>

                {/* Bell */}
                <button className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/8"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <Bell size={14} className="text-slate-400" />
                    <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-red-500 flex items-center justify-center text-[8px] font-bold text-white"
                        style={{ boxShadow: '0 0 6px rgba(239,68,68,0.8)' }}>3</span>
                </button>

                {/* Avatar */}
                <button className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-all"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="w-6 h-6 rounded-lg flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg, #00e5ff22, #7c3aed33)' }}>
                        <User size={12} className="text-cyan-400" />
                    </div>
                    <span className="text-xs text-slate-300 hidden md:block">Admin</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" style={{ boxShadow: '0 0 4px rgba(34,197,94,0.8)' }} />
                </button>
            </div>
        </header>
    );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Activity, BarChart2, Radio, Settings2, Shield, ChevronLeft,
  ChevronRight, Bell, Layers, Database, Users, LogOut, Zap, Briefcase
} from 'lucide-react';

const navItems = [
  { id: 'feed', icon: Activity, label: 'Live Feed', href: '/', badge: '247' },
  { id: 'dashboard', icon: BarChart2, label: 'Dashboard', href: '/dashboard', badge: null },
  { id: 'modules', icon: Briefcase, label: 'All Modules', href: '/modules', badge: null },
  { id: 'monitoring', icon: Radio, label: 'Monitoring', href: '/monitoring', badge: '12' },
  { id: 'config', icon: Settings2, label: 'Configuration', href: '/configuration', badge: null },
  { id: 'compliance', icon: Database, label: 'Compliance', href: '/compliance', badge: null },
];

export default function Sidebar({ activeItem, onItemClick }: {
  activeItem: string;
  onItemClick: (id: string) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 68 : 220 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex flex-col h-full border-r shrink-0"
      style={{
        background: 'linear-gradient(180deg, rgba(0,229,255,0.03) 0%, rgba(5,5,5,0) 100%), rgba(255,255,255,0.02)',
        borderColor: 'rgba(255,255,255,0.06)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="relative shrink-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #00e5ff22, #7c3aed33)', border: '1px solid rgba(0,229,255,0.3)' }}>
            <Shield size={16} className="text-cyan-400" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse-dot"
            style={{ boxShadow: '0 0 8px rgba(0,229,255,0.8)' }} />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-sm font-bold text-white leading-tight">ContextShield</p>
              <p className="text-[10px] text-cyan-400/60 font-mono tracking-wider">AI MODERATOR</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-2 overflow-y-auto space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id || (item.href === '/' && activeItem === 'feed');
          return (
            <Link key={item.id} href={item.href || '#'}>
              <button
                onClick={() => onItemClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
                  isActive ? 'nav-item-active' : 'hover:bg-white/5'
                }`}
              >
                <Icon
                  size={17}
                  className={`shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'}`}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.15 }}
                      className={`text-sm font-medium flex-1 text-left ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                      }`}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!collapsed && item.badge && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded-md text-cyan-400"
                    style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.2)' }}
                  >
                    {item.badge}
                  </motion.span>
                )}
              </button>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-2 py-4 border-t space-y-1" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        {/* Auth Links */}
        <Link href="/auth/login">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all group">
            <LogOut size={17} className="shrink-0 text-blue-400" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-slate-400 group-hover:text-slate-200"
                >
                  Login
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </Link>
        <Link href="/auth/signup">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all group">
            <Users size={17} className="shrink-0 text-emerald-400" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-slate-400 group-hover:text-slate-200"
                >
                  Sign Up
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </Link>
        {/* Alerts */}
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all group">
          <Bell size={17} className="shrink-0 text-amber-400" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm text-slate-400 group-hover:text-slate-200"
              >
                Alerts
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        {/* Status */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-1 p-2.5 rounded-lg"
              style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Zap size={11} className="text-green-400" />
                <span className="text-[10px] font-mono text-green-400">ALL SYSTEMS NOMINAL</span>
              </div>
              <div className="text-[9px] text-slate-500">v2.4.1 · 99.97% uptime</div>
            </motion.div>
          )}
        </AnimatePresence>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all group">
          <LogOut size={17} className="shrink-0 text-slate-500 group-hover:text-slate-300" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm text-slate-500 group-hover:text-slate-300"
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-7 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-all"
        style={{
          background: 'rgba(10,10,20,0.9)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 0 12px rgba(0,229,255,0.1)',
        }}
      >
        {collapsed
          ? <ChevronRight size={12} className="text-cyan-400" />
          : <ChevronLeft size={12} className="text-cyan-400" />
        }
      </button>
    </motion.aside>
  );
}

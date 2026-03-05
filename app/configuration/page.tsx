'use client';

import TopHeader from '@/components/TopHeader';
import Sidebar from '@/components/Sidebar';
import Link from 'next/link';
import { Slider } from '@radix-ui/react-slider';
import { useState } from 'react';

export default function ConfigurationPage() {
  const [hateThreshold, setHateThreshold] = useState(75);
  const [harassmentThreshold, setHarassmentThreshold] = useState(80);
  const [misinformationThreshold, setMisinformationThreshold] = useState(70);

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar activeItem="brand" onItemClick={() => {}} />
      <main className="flex-1 overflow-auto">
        <TopHeader />
        <div className="p-8 space-y-8 max-w-4xl">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-white">Policy Configuration</h1>
            <p className="text-slate-400 mt-2">Customize sensitivity thresholds and brand voice policies</p>
          </div>

          {/* Brand Settings */}
          <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 space-y-6">
            <h2 className="text-2xl font-bold text-white">Brand Voice Settings</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-4">Moderation Stance</label>
                <div className="grid grid-cols-3 gap-4">
                  {['Strict', 'Balanced', 'Lenient'].map((stance, idx) => (
                    <button
                      key={idx}
                      className={`p-4 rounded-lg border-2 transition-colors ${
                        idx === 1
                          ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                          : 'border-slate-700 bg-slate-900/50 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {stance}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Sensitivity Sliders */}
          <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 space-y-6">
            <h2 className="text-2xl font-bold text-white">Sensitivity Thresholds</h2>
            
            <div className="space-y-6">
              <ThresholdSlider
                label="Hate Speech"
                value={hateThreshold}
                onChange={setHateThreshold}
                description="Adjust sensitivity for hate speech detection"
              />
              <ThresholdSlider
                label="Harassment"
                value={harassmentThreshold}
                onChange={setHarassmentThreshold}
                description="Adjust sensitivity for harassment and bullying"
              />
              <ThresholdSlider
                label="Misinformation"
                value={misinformationThreshold}
                onChange={setMisinformationThreshold}
                description="Adjust sensitivity for false information detection"
              />
            </div>
          </section>

          {/* Regional Settings */}
          <section className="rounded-xl border border-slate-700 bg-slate-800/50 p-8 space-y-6">
            <h2 className="text-2xl font-bold text-white">Regional Customization</h2>
            
            <div className="grid grid-cols-2 gap-4">
              {['US/North America', 'EU/GDPR', 'Asia-Pacific', 'Middle East'].map((region, idx) => (
                <button
                  key={idx}
                  className="p-4 rounded-lg border border-slate-700 bg-slate-900/50 hover:border-slate-600 hover:bg-slate-800 transition-colors text-left"
                >
                  <p className="font-medium text-white">{region}</p>
                  <p className="text-xs text-slate-400 mt-1">Customize for this region</p>
                </button>
              ))}
            </div>
          </section>

          {/* Save Button */}
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium text-white transition-colors">
              Save Configuration
            </button>
            <button className="px-6 py-3 border border-slate-600 hover:border-slate-500 rounded-lg font-medium text-slate-300 hover:text-white transition-colors">
              Reset to Defaults
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function ThresholdSlider({
  label,
  value,
  onChange,
  description,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  description: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <label className="block text-sm font-medium text-white mb-1">{label}</label>
          <p className="text-xs text-slate-400">{description}</p>
        </div>
        <span className="text-2xl font-bold text-blue-400">{value}%</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(val) => onChange(val[0])}
        min={0}
        max={100}
        step={1}
        className="w-full"
      />
      <p className="text-xs text-slate-400">Lower = more sensitive | Higher = more permissive</p>
    </div>
  );
}

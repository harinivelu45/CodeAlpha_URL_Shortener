import React from 'react';
import { Link2, Sparkles, BarChart2, ArrowRight } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Paste Destination URL',
      description: 'Enter any lengthy web address into the LinkForge URL shortener engine.',
      icon: Link2,
      accent: 'from-indigo-500 to-indigo-600',
    },
    {
      number: '02',
      title: 'Forge & Customize',
      description: 'Generate an ultra-compact unique 6-character code or set a custom memorable alias.',
      icon: Sparkles,
      accent: 'from-indigo-600 to-cyan-500',
    },
    {
      number: '03',
      title: 'Share & Track Telemetry',
      description: 'Copy your short URL or QR code, share anywhere, and monitor real-time click traffic.',
      icon: BarChart2,
      accent: 'from-cyan-500 to-emerald-500',
    },
  ];

  return (
    <section className="w-full py-10 border-t border-dark-border/80">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3.5 py-1 rounded-full border border-cyan-500/20">
          Workflow
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          How LinkForge Works in 3 Simple Steps
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Streamlined for instant shortening without registration walls or unnecessary friction.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div
              key={idx}
              className="relative p-6 sm:p-7 rounded-3xl bg-[#0c1220]/80 border border-dark-border hover:border-indigo-500/40 transition-all flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-11 h-11 rounded-2xl bg-gradient-to-tr ${step.accent} flex items-center justify-center text-white shadow-lg`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xl font-black text-slate-700 group-hover:text-indigo-400 transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};


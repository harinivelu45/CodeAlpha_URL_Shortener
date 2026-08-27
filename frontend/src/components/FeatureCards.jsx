import React from 'react';
import { 
  Zap, 
  Sparkles, 
  BarChart3, 
  QrCode, 
  ShieldCheck, 
  Code2 
} from 'lucide-react';

export const FeatureCards = () => {
  const features = [
    {
      icon: Zap,
      title: 'Ultra-Fast Redirections',
      description: 'Indexed database lookup engine guarantees sub-millisecond redirect speeds for users worldwide.',
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
    },
    {
      icon: Sparkles,
      title: 'Custom Slugs & Aliases',
      description: 'Create memorable, branded short links (e.g. linkforge.io/my-portfolio) instead of random characters.',
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
    },
    {
      icon: BarChart3,
      title: 'Real-Time Click Analytics',
      description: 'Track aggregate click performance, peak engagement, and link popularity with instant dashboard metrics.',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
    },
    {
      icon: QrCode,
      title: 'Instant Mobile QR Codes',
      description: 'Generate high-resolution PNG QR codes on-the-fly for physical print, marketing flyers, or mobile scans.',
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
    },
    {
      icon: ShieldCheck,
      title: 'Hardened Security',
      description: 'Equipped with Helmet security headers, CORS origin isolation, input sanitization, and collision prevention.',
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/20',
    },
    {
      icon: Code2,
      title: 'Developer REST API',
      description: 'Clean Express.js endpoints ready for programmatic integration, bots, automation, and CI/CD pipelines.',
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
    },
  ];

  return (
    <section className="w-full py-10">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1 rounded-full border border-indigo-500/20">
          Core Capabilities
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Everything You Need to Power Smart Links
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Built with modern architecture to give you full control over short URLs, redirection, and telemetry.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-[#0c1220]/80 border border-dark-border hover:border-indigo-500/40 glass-panel-hover transition-all duration-300 flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-3.5">
                <div className={`w-11 h-11 rounded-2xl ${item.bg} border ${item.border} flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};


import React from 'react';
import { Sparkles, Shield, Zap, MousePointerClick, QrCode, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HeroSection = () => {
  return (
    <section className="relative pt-4 pb-10 sm:pt-10 sm:pb-14 text-center space-y-6 max-w-4xl mx-auto">
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-subtle" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none -z-10" />

      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#101726]/90 border border-indigo-500/30 text-xs font-semibold text-indigo-300 shadow-lg shadow-indigo-500/10 animate-fade-in backdrop-blur-md">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>
        <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
        <span>LinkForge Engine 2.0 • Ultra-Fast URL Shortener</span>
      </div>

      {/* Hero Headline */}
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
        Shorten, Share & Track <br className="hidden sm:inline" />
        Your Links with{' '}
        <span className="brand-gradient-text">
          Precision.
        </span>
      </h1>

      {/* Subtitle */}
      <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
        Transform lengthy, messy links into branded, high-speed short URLs. Get real-time click tracking, instant QR code generation, and custom slugs—built for developers and creators.
      </p>

      {/* Trust Badges */}
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-slate-300">
        <div className="flex items-center gap-1.5 bg-[#0e1626]/80 border border-dark-border px-3.5 py-1.5 rounded-full backdrop-blur-sm">
          <Zap className="w-3.5 h-3.5 text-indigo-400" />
          <span>Sub-Millisecond Redirects</span>
        </div>
        <div className="flex items-center gap-1.5 bg-[#0e1626]/80 border border-dark-border px-3.5 py-1.5 rounded-full backdrop-blur-sm">
          <MousePointerClick className="w-3.5 h-3.5 text-cyan-400" />
          <span>Live Click Telemetry</span>
        </div>
        <div className="flex items-center gap-1.5 bg-[#0e1626]/80 border border-dark-border px-3.5 py-1.5 rounded-full backdrop-blur-sm">
          <QrCode className="w-3.5 h-3.5 text-emerald-400" />
          <span>Instant Mobile QR</span>
        </div>
        <div className="flex items-center gap-1.5 bg-[#0e1626]/80 border border-dark-border px-3.5 py-1.5 rounded-full backdrop-blur-sm">
          <Shield className="w-3.5 h-3.5 text-violet-400" />
          <span>Helmet Security</span>
        </div>
      </div>
    </section>
  );
};


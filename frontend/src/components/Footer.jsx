import React from 'react';
import { Link2, Shield, Cpu, ExternalLink, Sparkles, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-dark-border/80 bg-[#060910] text-slate-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 p-[1px]">
                <div className="w-full h-full bg-[#0b101c] rounded-[11px] flex items-center justify-center">
                  <Link2 className="w-4 h-4 text-indigo-400 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Link<span className="brand-gradient-text">Forge</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Engineered for speed, security, and developer clarity. Generate high-performance short links, track real-time analytics, and create instant mobile QR codes.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0c1220] border border-dark-border text-[11px] font-mono text-slate-300">
                <Shield className="w-3.5 h-3.5 text-emerald-400" /> Helmet Hardened
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0c1220] border border-dark-border text-[11px] font-mono text-slate-300">
                <Database className="w-3.5 h-3.5 text-cyan-400" /> Supabase PostgreSQL
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Application</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/" className="hover:text-indigo-400 transition-colors">Home Landing</Link>
              </li>
              <li>
                <Link to="/workspace" className="hover:text-indigo-400 transition-colors">Shortener Studio</Link>
              </li>
              <li>
                <Link to="/history" className="hover:text-indigo-400 transition-colors">Link Directory</Link>
              </li>
              <li>
                <Link to="/analytics" className="hover:text-indigo-400 transition-colors">Analytics Dashboard</Link>
              </li>
            </ul>
          </div>

          {/* Architecture Spec */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Architecture</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" /> React 18 & Vite
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> Tailwind CSS & Lucide
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Node.js & Express REST
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Supabase PostgreSQL
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-dark-border/80 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            &copy; {new Date().getFullYear()} LinkForge URL Shortener Engine.
          </div>
          <div className="flex items-center gap-2">
            <span>Built with precision for CodeAlpha</span>
          </div>
        </div>
      </div>
    </footer>
  );
};


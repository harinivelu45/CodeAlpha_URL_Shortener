import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Link2, BarChart3, History, Sparkles, Menu, X, Zap, CheckCircle2, AlertCircle } from 'lucide-react';
import { checkHealth } from '../api/urlApi';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [serverStatus, setServerStatus] = useState('checking'); // 'online' | 'offline' | 'checking'
  const location = useLocation();

  useEffect(() => {
    let isMounted = true;
    const verifyApi = async () => {
      try {
        await checkHealth();
        if (isMounted) setServerStatus('online');
      } catch (err) {
        if (isMounted) setServerStatus('offline');
      }
    };

    verifyApi();
    const interval = setInterval(verifyApi, 25000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Shortener', path: '/workspace', icon: Zap },
    { name: 'History', path: '/history', icon: History },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-dark-border/80 bg-[#080c14]/85 backdrop-blur-2xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300">
              <div className="w-full h-full bg-[#0b101c] rounded-[10px] flex items-center justify-center">
                <Link2 className="w-5 h-5 text-indigo-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold tracking-tight text-white">
                  Link<span className="brand-gradient-text">Forge</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold uppercase bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  v2.0
                </span>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                High-Speed URL Engine
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#0e1626]/80 p-1.5 rounded-full border border-dark-border/90 shadow-inner">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`
              }
            >
              <span>Home</span>
            </NavLink>

            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action / Server Health Status */}
          <div className="hidden md:flex items-center gap-3">
            {/* Live API Health Status Pill */}
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-colors ${
                serverStatus === 'online'
                  ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                  : serverStatus === 'offline'
                  ? 'bg-rose-950/40 border-rose-500/30 text-rose-300'
                  : 'bg-slate-800/50 border-slate-700 text-slate-400'
              }`}
              title={
                serverStatus === 'online'
                  ? 'Backend API Connected & Responsive'
                  : serverStatus === 'offline'
                  ? 'Backend API Offline / Unreachable'
                  : 'Connecting to API...'
              }
            >
              <span className="relative flex h-2 w-2">
                {serverStatus === 'online' && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                )}
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    serverStatus === 'online'
                      ? 'bg-emerald-400'
                      : serverStatus === 'offline'
                      ? 'bg-rose-500'
                      : 'bg-amber-400'
                  }`}
                ></span>
              </span>
              <span>
                {serverStatus === 'online'
                  ? 'API Live'
                  : serverStatus === 'offline'
                  ? 'API Offline'
                  : 'Connecting...'}
              </span>
            </div>

            {/* Quick Shorten CTA */}
            <Link
              to="/workspace"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-100" />
              <span>Create Link</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center gap-2">
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                serverStatus === 'online'
                  ? 'bg-emerald-500'
                  : serverStatus === 'offline'
                  ? 'bg-rose-500'
                  : 'bg-amber-500'
              }`}
              title={`API Status: ${serverStatus}`}
            />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-[#0a0f1d] px-4 pt-3 pb-6 space-y-2 animate-slide-down">
          <NavLink
            to="/"
            end
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-800/80'
              }`
            }
          >
            <span>Home</span>
          </NavLink>

          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-800/80'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          <div className="pt-2 border-t border-slate-800/80">
            <Link
              to="/workspace"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-500/25 text-sm"
            >
              <Zap className="w-4 h-4" />
              <span>Open Shortener Studio</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};


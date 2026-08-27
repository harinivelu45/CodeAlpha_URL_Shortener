import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertTriangle, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4 max-w-lg mx-auto">
      <div className="p-5 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-6 shadow-glow-sm">
        <AlertTriangle className="w-12 h-12 text-indigo-400" />
      </div>
      <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 mb-2">
        Error 404
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
        Page Not Found
      </h1>
      <p className="text-xs sm:text-sm text-slate-400 max-w-md mb-8 leading-relaxed">
        The page or resource you are attempting to reach does not exist or may have been relocated.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all active:scale-95"
        >
          <Home className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
        <Link
          to="/workspace"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs sm:text-sm font-semibold transition-all active:scale-95 border border-slate-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Shortener Studio</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;


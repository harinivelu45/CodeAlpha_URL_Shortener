import React, { useState } from 'react';
import { Analytics } from '../components/Analytics';
import { Link } from 'react-router-dom';
import { Zap, Sparkles } from 'lucide-react';

export const AnalyticsPage = () => {
  const [refreshSignal, setRefreshSignal] = useState(0);

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-4 sm:py-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-dark-border/80">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Traffic & Link Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Real-time redirect telemetry, total database records, and engagement leaderboards.
          </p>
        </div>
        <Link
          to="/workspace"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white text-xs sm:text-sm font-semibold transition-all shadow-lg shadow-indigo-500/25 active:scale-95 w-fit"
        >
          <Sparkles className="w-4 h-4" />
          <span>Shorten Link</span>
        </Link>
      </div>

      <Analytics refreshSignal={refreshSignal} />
    </div>
  );
};

export default AnalyticsPage;


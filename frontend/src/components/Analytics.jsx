import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Link2, 
  MousePointerClick, 
  TrendingUp, 
  Flame, 
  Clock, 
  RefreshCw, 
  ExternalLink,
  Activity,
  Award,
  Zap,
  CheckCircle2,
  Globe,
  Layers,
  Sparkles
} from 'lucide-react';
import { getAnalytics } from '../api/urlApi';
import { getShortUrl, getDomainName } from '../utils/urlHelper';

export const Analytics = ({ refreshSignal }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAnalyticsData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAnalytics();
      if (response.success) {
        setData(response.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to load analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalyticsData();
  }, [refreshSignal]);

  return (
    <div className="w-full space-y-8">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Traffic & Link Telemetry
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time redirect metrics and aggregate click intelligence.
          </p>
        </div>

        <button
          onClick={fetchAnalyticsData}
          disabled={loading}
          className="p-2.5 rounded-xl bg-[#070b14] border border-dark-border text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none"
          title="Refresh analytics statistics"
          aria-label="Refresh analytics statistics"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
        </button>
      </div>

      {loading ? (
        /* Loading Skeletons */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#0c1322]/70 border border-dark-border animate-pulse h-32"
            ></div>
          ))}
        </div>
      ) : error ? (
        <div className="p-6 rounded-2xl bg-rose-950/30 border border-rose-500/30 text-rose-300 text-sm text-center">
          {error}
        </div>
      ) : data ? (
        <>
          {/* KPI Stat Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Total URLs */}
            <div className="p-5 rounded-2xl bg-[#0c1220]/80 border border-dark-border shadow-lg relative overflow-hidden group hover:border-indigo-500/40 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Links</span>
                <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <Link2 className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
                  {data.totalUrls || 0}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 font-medium">
                  <Activity className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Active in PostgreSQL</span>
                </div>
              </div>
            </div>

            {/* Total Clicks */}
            <div className="p-5 rounded-2xl bg-[#0c1220]/80 border border-dark-border shadow-lg relative overflow-hidden group hover:border-emerald-500/40 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Clicks</span>
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <MousePointerClick className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight text-emerald-400">
                  {data.totalClicks || 0}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 font-medium">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Recorded redirects</span>
                </div>
              </div>
            </div>

            {/* Average Clicks per Link */}
            <div className="p-5 rounded-2xl bg-[#0c1220]/80 border border-dark-border shadow-lg relative overflow-hidden group hover:border-cyan-500/40 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Avg Clicks / Link</span>
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Zap className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight text-cyan-300">
                  {data.avgClicks || 0}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Average engagement</span>
                </div>
              </div>
            </div>

            {/* Highest Clicks */}
            <div className="p-5 rounded-2xl bg-[#0c1220]/80 border border-dark-border shadow-lg relative overflow-hidden group hover:border-amber-500/40 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Peak Link Clicks</span>
                <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <Flame className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tracking-tight text-amber-300">
                  {data.maxClicks || 0}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1.5 font-medium">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>Top performing URL</span>
                </div>
              </div>
            </div>
          </div>

          {/* Top Performing Leaderboard & Recent Activity Feed */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Top Performing URLs Leaderboard */}
            <div className="p-6 rounded-3xl bg-[#0b101d]/90 border border-dark-border space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-dark-border/80 pb-3">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-400" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Top Performing Links</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-500">Ranked by clicks</span>
              </div>

              {!data.topUrls || data.topUrls.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center font-mono">No traffic activity recorded yet.</p>
              ) : (
                <div className="space-y-3 pt-1">
                  {data.topUrls.map((item, idx) => {
                    const maxClicks = Math.max(...data.topUrls.map((u) => u.clicks), 1);
                    const percentage = Math.round((item.clicks / maxClicks) * 100);
                    const shortUrl = getShortUrl(item);

                    return (
                      <div key={item._id} className="space-y-2 p-3 rounded-xl bg-[#080c17]/60 hover:bg-[#0e1628] border border-dark-border/60 transition-colors">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 truncate pr-2">
                            <span className={`w-5 h-5 rounded-full font-mono text-[10px] font-bold flex items-center justify-center flex-shrink-0 ${
                              idx === 0
                                ? 'bg-amber-400/20 border border-amber-400/40 text-amber-300'
                                : idx === 1
                                ? 'bg-slate-400/20 border border-slate-400/40 text-slate-200'
                                : idx === 2
                                ? 'bg-amber-700/20 border border-amber-700/40 text-amber-400'
                                : 'bg-slate-800 border border-slate-700 text-slate-400'
                            }`}>
                              #{idx + 1}
                            </span>
                            <span className="font-mono text-indigo-400 font-bold">/{item.shortCode}</span>
                            <span className="text-slate-400 truncate max-w-[160px] sm:max-w-[220px]">
                              {item.title || item.originalUrl}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="font-mono font-bold text-emerald-400">{item.clicks} clicks</span>
                            <a
                              href={shortUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-500 hover:text-slate-200 p-1"
                              title="Test redirect link"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>

                        {/* Visual Progress Bar */}
                        <div className="w-full h-1.5 bg-[#0a0f1d] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-500"
                            style={{ width: `${Math.max(percentage, 6)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Recent Link Feed */}
            <div className="p-6 rounded-3xl bg-[#0b101d]/90 border border-dark-border space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-dark-border/80 pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Recently Created Links</h3>
                </div>
                <span className="text-[11px] font-mono text-slate-500">Latest additions</span>
              </div>

              {!data.recentUrls || data.recentUrls.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center font-mono">No links forged yet.</p>
              ) : (
                <div className="space-y-2.5 pt-1">
                  {data.recentUrls.map((item) => (
                    <div
                      key={item._id}
                      className="p-3 rounded-xl bg-[#080c17]/60 border border-dark-border/60 flex items-center justify-between text-xs hover:bg-[#0e1628] transition-colors"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span className="font-mono text-indigo-400 font-bold">/{item.shortCode}</span>
                        <span className="text-slate-400 truncate max-w-[160px] sm:max-w-[220px]">
                          {item.originalUrl}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono flex-shrink-0">
                        {new Date(item.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </>
      ) : null}
    </div>
  );
};


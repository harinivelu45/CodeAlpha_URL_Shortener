import React, { useState } from 'react';
import { UrlShortener } from '../components/UrlShortener';
import { UrlHistory } from '../components/UrlHistory';
import { Zap, Sparkles } from 'lucide-react';

export const WorkspacePage = () => {
  const [refreshSignal, setRefreshSignal] = useState(0);

  const handleUrlCreated = () => {
    setRefreshSignal((prev) => prev + 1);
  };

  const handleUrlDeleted = () => {
    setRefreshSignal((prev) => prev + 1);
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto py-4 sm:py-6">
      {/* Workspace Studio Header */}
      <div className="text-center space-y-3 max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20 shadow-sm">
          <Zap className="w-3.5 h-3.5" />
          <span>Shortener Studio</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Create & Customize Short Links
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Paste any destination URL, configure optional custom alias slugs and tags, and generate instant QR codes.
        </p>
      </div>

      {/* Main Shortener Box */}
      <UrlShortener onUrlCreated={handleUrlCreated} />

      {/* History Feed */}
      <div className="pt-8 border-t border-dark-border/80">
        <UrlHistory refreshSignal={refreshSignal} onUrlDeleted={handleUrlDeleted} />
      </div>
    </div>
  );
};

export default WorkspacePage;


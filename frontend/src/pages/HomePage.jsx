import React, { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { UrlShortener } from '../components/UrlShortener';
import { UrlHistory } from '../components/UrlHistory';
import { Analytics } from '../components/Analytics';
import { FeatureCards } from '../components/FeatureCards';
import { HowItWorks } from '../components/HowItWorks';

export const HomePage = () => {
  const [refreshSignal, setRefreshSignal] = useState(0);

  const handleUrlCreated = () => {
    setRefreshSignal((prev) => prev + 1);
  };

  const handleUrlDeleted = () => {
    setRefreshSignal((prev) => prev + 1);
  };

  return (
    <div className="space-y-16 lg:space-y-24">
      {/* Hero Header */}
      <HeroSection />

      {/* Primary Shortener Workspace Widget */}
      <div id="shortener" className="-mt-6 scroll-mt-24">
        <UrlShortener onUrlCreated={handleUrlCreated} />
      </div>

      {/* Analytics KPI Overview */}
      <div className="pt-4">
        <Analytics refreshSignal={refreshSignal} />
      </div>

      {/* Recent History Preview */}
      <div className="pt-4">
        <UrlHistory refreshSignal={refreshSignal} onUrlDeleted={handleUrlDeleted} />
      </div>

      {/* Features Showcase */}
      <FeatureCards />

      {/* How It Works Workflow */}
      <HowItWorks />
    </div>
  );
};

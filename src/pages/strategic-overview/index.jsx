import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import KPICard from './components/KPICard';
import StrategicMetricsChart from './components/StrategicMetricsChart';
import NarrativeInsights from './components/NarrativeInsights';
import PerformanceMatrix from './components/PerformanceMatrix';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const StrategicOverview = () => {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRealTimeActive, setIsRealTimeActive] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    if (isRealTimeActive) {
      const interval = setInterval(() => {
        setLastUpdated(new Date());
      }, 15 * 60 * 1000); // Update every 15 minutes

      return () => clearInterval(interval);
    }
  }, [isRealTimeActive]);

  const kpiData = [
    {
      title: 'Strategic Goals Progress',
      value: '87',
      unit: '%',
      trend: 'up',
      trendValue: '+5.2%',
      threshold: 'excellent',
      description: 'Overall strategic objectives completion',
      icon: 'Target',
      sparklineData: [78, 82, 85, 83, 87, 87]
    },
    {
      title: 'Total Program ROI',
      value: '168',
      unit: '%',
      trend: 'up',
      trendValue: '+12.3%',
      threshold: 'excellent',
      description: 'Return on investment across all programs',
      icon: 'TrendingUp',
      sparklineData: [145, 152, 148, 156, 162, 168]
    },
    {
      title: 'Active SME Count',
      value: '1,580',
      unit: '',
      trend: 'up',
      trendValue: '+8.7%',
      threshold: 'good',
      description: 'Currently engaged small & medium enterprises',
      icon: 'Building2',
      sparklineData: [1250, 1320, 1380, 1450, 1520, 1580]
    },
    {
      title: 'Partner Engagement Score',
      value: '92',
      unit: '%',
      trend: 'up',
      trendValue: '+3.1%',
      threshold: 'excellent',
      description: 'Partner satisfaction and activity levels',
      icon: 'Handshake',
      sparklineData: [82, 79, 84, 87, 89, 92]
    },
    {
      title: 'Platform Adoption Rate',
      value: '94',
      unit: '%',
      trend: 'up',
      trendValue: '+6.8%',
      threshold: 'excellent',
      description: 'Digital platform utilization across ecosystem',
      icon: 'Smartphone',
      sparklineData: [78, 82, 85, 88, 91, 94]
    },
    {
      title: 'Ecosystem Health Index',
      value: '95',
      unit: '%',
      trend: 'up',
      trendValue: '+4.5%',
      threshold: 'excellent',
      description: 'Overall ecosystem vitality and sustainability',
      icon: 'Activity',
      sparklineData: [85, 87, 89, 91, 93, 95]
    }
  ];

  const formatLastUpdated = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    return date?.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-12 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Clean Page Header */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-2">
                <h1 className="text-4xl font-light text-foreground tracking-tight">Strategic Overview</h1>
                <p className="text-base text-muted-foreground max-w-2xl">
                  Executive command center with comprehensive KPI oversight and strategic insights
                </p>
              </div>
              
              {/* Cleaner Header Controls */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 px-4 py-3 bg-card border border-border rounded-xl">
                  <div className={`w-2 h-2 rounded-full ${isRealTimeActive ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'}`} />
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-card-foreground">
                      {isRealTimeActive ? 'Live Data' : 'Paused'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Updated {formatLastUpdated(lastUpdated)}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsRealTimeActive(!isRealTimeActive)}
                    iconName={isRealTimeActive ? 'Pause' : 'Play'}
                    iconPosition="left"
                  >
                    {isRealTimeActive ? 'Pause' : 'Resume'}
                  </Button>
                  
                  <Button 
                    variant="default" 
                    size="sm" 
                    iconName="RefreshCw" 
                    iconPosition="left"
                  >
                    Refresh
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Clean KPI Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
            {kpiData?.map((kpi, index) => (
              <KPICard
                key={index}
                title={kpi?.title}
                value={kpi?.value}
                unit={kpi?.unit}
                trend={kpi?.trend}
                trendValue={kpi?.trendValue}
                threshold={kpi?.threshold}
                description={kpi?.description}
                icon={kpi?.icon}
                sparklineData={kpi?.sparklineData}
              />
            ))}
          </div>

          {/* Clean Main Content Layout */}
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-8 mb-12">
            {/* Chart Section - 3/5 width */}
            <div className="xl:col-span-3">
              <StrategicMetricsChart />
            </div>
            
            {/* Insights Section - 2/5 width */}
            <div className="xl:col-span-2">
              <NarrativeInsights />
            </div>
          </div>

          {/* Performance Matrix - Full Width */}
          <div className="mb-12">
            <PerformanceMatrix />
          </div>

          {/* Clean Footer */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pt-8 border-t border-border">
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Icon name="Database" size={16} />
                <span>12 data sources active</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Shield" size={16} />
                <span>All systems operational</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Clock" size={16} />
                <span>Next update: {new Date(Date.now() + 15 * 60 * 1000)?.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
                Export
              </Button>
              <Button variant="outline" size="sm" iconName="Share" iconPosition="left">
                Share
              </Button>
              <Button variant="outline" size="sm" iconName="Settings" iconPosition="left">
                Settings
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StrategicOverview;
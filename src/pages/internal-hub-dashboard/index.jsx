import React, { useState } from 'react';
import Header from 'components/ui/Header';
import HeroSection from './components/HeroSection';
import CategoryCard from './components/CategoryCard';
import SearchBar from './components/SearchBar';
import HubToggle from './components/HubToggle';
import { Clock } from 'lucide-react';

const InternalHubDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdmin, setIsAdmin] = useState(true); // Mock admin status

  // Mock recent dashboards data
  const recentDashboards = [
    {
      id: 'int-strategy-goals',
      title: 'Organizational Goals & Performance',
      category: 'Strategic',
      lastAccessed: '2 hours ago',
      route: '/dashboard/int-strategy-goals'
    },
    {
      id: 'int-ops-service-efficiency',
      title: 'Service Delivery & Efficiency',
      category: 'Operations',
      lastAccessed: '4 hours ago',
      route: '/dashboard/int-ops-service-efficiency'
    },
    {
      id: 'int-market-sme-health',
      title: 'SME Portfolio Health',
      category: 'Market',
      lastAccessed: '1 day ago',
      route: '/dashboard/int-market-sme-health'
    }
  ];

  // Dashboard categories data
  const categories = [
    {
      id: 'strategic',
      title: 'Strategic',
      description: 'Organizational goals and strategic performance tracking',
      icon: 'Target',
      color: 'bg-blue-500',
      dashboards: [
        {
          id: 'int-strategy-goals',
          title: 'Organizational Goals & Performance',
          description: 'Track strategic objectives and organizational KPIs',
          route: '/dashboard/int-strategy-goals',
          metrics: { completion: '89%', target: '95%' }
        },
        {
          id: 'int-strategy-program-impact',
          title: 'Program Impact & Alignment',
          description: 'Measure program effectiveness and strategic alignment',
          route: '/dashboard/int-strategy-program-impact',
          metrics: { impact: '92%', alignment: '87%' }
        }
      ]
    },
    {
      id: 'operations',
      title: 'Operations',
      description: 'Service delivery and operational efficiency metrics',
      icon: 'Settings',
      color: 'bg-green-500',
      dashboards: [
        {
          id: 'int-ops-service-efficiency',
          title: 'Service Delivery & Efficiency',
          description: 'Monitor service quality and delivery performance',
          route: '/dashboard/int-ops-service-efficiency',
          metrics: { efficiency: '94%', satisfaction: '91%' }
        },
        {
          id: 'int-ops-platform-adoption',
          title: 'Platform Adoption & Utilization',
          description: 'Track platform usage and user engagement metrics',
          route: '/dashboard/int-ops-platform-adoption',
          metrics: { adoption: '78%', utilization: '85%' }
        }
      ]
    },
    {
      id: 'market',
      title: 'Market',
      description: 'SME portfolio health and market performance analysis',
      icon: 'TrendingUp',
      color: 'bg-purple-500',
      dashboards: [
        {
          id: 'int-market-sme-health',
          title: 'SME Portfolio Health',
          description: 'Monitor SME financial health and growth indicators',
          route: '/dashboard/int-market-sme-health',
          metrics: { health: '86%', growth: '+12%' }
        },
        {
          id: 'int-market-partner-performance',
          title: 'Partner Network Performance',
          description: 'Evaluate partner ecosystem and collaboration metrics',
          route: '/dashboard/int-market-partner-performance',
          metrics: { performance: '88%', partnerships: '156' }
        }
      ]
    }
  ];

  const allDashboards = categories?.flatMap(category => 
    category?.dashboards?.map(dashboard => ({
      ...dashboard,
      category: category?.title
    }))
  );

  const filteredDashboards = searchQuery 
    ? allDashboards?.filter(dashboard => 
        dashboard?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        dashboard?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        dashboard?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      )
    : allDashboards;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hub Toggle for Admin */}
          {isAdmin && (
            <div className="mb-6">
              <HubToggle currentHub="internal" />
            </div>
          )}

          {/* Hero Section */}
          <HeroSection userRole="internal" />

          {/* Search Bar */}
          <div className="mb-8">
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              dashboards={allDashboards}
            />
          </div>

          {/* Search Results */}
          {searchQuery && (
            <div className="mb-8">
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">
                  Search Results ({filteredDashboards?.length})
                </h3>
                <div className="grid gap-3">
                  {filteredDashboards?.map(dashboard => (
                    <div
                      key={dashboard?.id}
                      className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                    >
                      <div>
                        <h4 className="font-medium text-card-foreground">{dashboard?.title}</h4>
                        <p className="text-sm text-muted-foreground">{dashboard?.category} • {dashboard?.description}</p>
                      </div>
                      <button
                        onClick={() => window.location.href = dashboard?.route}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                      >
                        View
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Category Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {categories?.map(category => (
              <CategoryCard
                key={category?.id}
                category={category}
              />
            ))}
          </div>

          {/* Recent Dashboards Viewed - Moved to bottom */}
          <div className="mb-8">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold text-card-foreground">Recent Dashboards Viewed</h3>
              </div>
              <div className="grid gap-3">
                {recentDashboards?.map(dashboard => (
                  <div
                    key={dashboard?.id}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
                    onClick={() => window.location.href = dashboard?.route}
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-card-foreground">{dashboard?.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-muted-foreground">{dashboard?.category}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{dashboard?.lastAccessed}</span>
                      </div>
                    </div>
                    <button
                      className="px-3 py-1.5 bg-primary/10 text-primary rounded-md text-sm font-medium hover:bg-primary/20 transition-colors"
                      onClick={(e) => {
                        e?.stopPropagation();
                        window.location.href = dashboard?.route;
                      }}
                    >
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InternalHubDashboard;
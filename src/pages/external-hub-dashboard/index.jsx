import React, { useState } from 'react';
import Header from 'components/ui/Header';
import HeroSection from './components/HeroSection';
import CategoryCard from './components/CategoryCard';
import SearchBar from './components/SearchBar';
import HubToggle from '../internal-hub-dashboard/components/HubToggle';

const ExternalHubDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdmin, setIsAdmin] = useState(true); // Mock admin status

  // Dashboard categories data for external hub
  const categories = [
    {
      id: 'engagement',
      title: 'Engagement',
      description: 'Partner interaction and stakeholder engagement analytics',
      icon: 'Users',
      color: 'bg-orange-500',
      dashboards: [
        {
          id: 'ext-engagement-sentiment',
          title: 'Ecosystem Engagement & Sentiment',
          description: 'Monitor stakeholder sentiment and engagement levels',
          route: '/dashboard/ext-engagement-sentiment',
          metrics: { sentiment: '84%', engagement: '76%' }
        },
        {
          id: 'ext-engagement-outreach',
          title: 'Communication & Outreach Effectiveness',
          description: 'Track communication campaigns and outreach success',
          route: '/dashboard/ext-engagement-outreach',
          metrics: { reach: '12.5K', effectiveness: '89%' }
        }
      ]
    },
    {
      id: 'operations',
      title: 'Operations',
      description: 'External program participation and service feedback',
      icon: 'Activity',
      color: 'bg-teal-500',
      dashboards: [
        {
          id: 'ext-ops-participation',
          title: 'SME Program Participation & Activity',
          description: 'Monitor external SME participation in programs',
          route: '/dashboard/ext-ops-participation',
          metrics: { participation: '67%', activity: '924' }
        },
        {
          id: 'ext-ops-service-feedback',
          title: 'Service Quality & Feedback',
          description: 'Collect and analyze external service feedback',
          route: '/dashboard/ext-ops-service-feedback',
          metrics: { quality: '4.6/5', feedback: '92%' }
        }
      ]
    },
    {
      id: 'market',
      title: 'Market',
      description: 'Ecosystem trends and competitive market analysis',
      icon: 'Globe',
      color: 'bg-indigo-500',
      dashboards: [
        {
          id: 'ext-market-ecosystem-trends',
          title: 'Abu Dhabi SME Ecosystem Trends',
          description: 'Track regional SME ecosystem developments',
          route: '/dashboard/ext-market-ecosystem-trends',
          metrics: { growth: '+18%', trends: '25' }
        },
        {
          id: 'ext-market-competitiveness',
          title: 'Market Competitiveness & Benchmark',
          description: 'Compare market positioning and competitiveness',
          route: '/dashboard/ext-market-competitiveness',
          metrics: { score: '87/100', ranking: '#3' }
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
              <HubToggle currentHub="external" />
            </div>
          )}

          {/* Hero Section */}
          <HeroSection userRole="external" />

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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {categories?.map(category => (
              <CategoryCard
                key={category?.id}
                category={category}
              />
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-2xl font-bold text-orange-600">8.2K</div>
              <div className="text-sm text-muted-foreground">External Users</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-2xl font-bold text-teal-600">156</div>
              <div className="text-sm text-muted-foreground">Partner Orgs</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-2xl font-bold text-indigo-600">92%</div>
              <div className="text-sm text-muted-foreground">Satisfaction</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="text-2xl font-bold text-green-600">67%</div>
              <div className="text-sm text-muted-foreground">Engagement</div>
            </div>
          </div>

          {/* Partner Activity Feed */}
          <div className="mt-8 bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-card-foreground">Recent Partner Activity</h3>
              <button className="text-sm text-primary hover:text-primary/80">View All</button>
            </div>
            <div className="space-y-4">
              {[
                {
                  partner: 'Dubai SME Association',
                  activity: 'Shared market insights dashboard',
                  time: '2 hours ago',
                  status: 'active'
                },
                {
                  partner: 'Abu Dhabi Chamber',
                  activity: 'Downloaded ecosystem report',
                  time: '4 hours ago',
                  status: 'active'
                },
                {
                  partner: 'ADGM Regulatory',
                  activity: 'Updated compliance metrics',
                  time: '6 hours ago',
                  status: 'pending'
                }
              ]?.map((item, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                  <div className={`w-2 h-2 rounded-full ${
                    item?.status === 'active' ? 'bg-green-500' : 'bg-orange-500'
                  }`}></div>
                  <div className="flex-1">
                    <div className="font-medium text-card-foreground">{item?.partner}</div>
                    <div className="text-sm text-muted-foreground">{item?.activity}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{item?.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExternalHubDashboard;
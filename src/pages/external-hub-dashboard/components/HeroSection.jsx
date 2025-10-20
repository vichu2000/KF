import React from 'react';
import Icon from 'components/AppIcon';

const HeroSection = ({ userRole }) => {
  const getTimeGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const roleConfig = {
    external: {
      badge: 'External Relations',
      badgeColor: 'bg-orange-100 text-orange-800 border-orange-200',
      title: 'Partnership Command Center',
      description: 'Engage with external stakeholders, monitor partner activities, and track ecosystem performance.',
      icon: 'Globe',
      iconColor: 'text-orange-600'
    }
  };

  const config = roleConfig?.[userRole] || roleConfig?.external;

  return (
    <div className="mb-12">
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 rounded-xl p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${config?.badgeColor}`}>
                <Icon name={config?.icon} size={14} className="mr-1" />
                {config?.badge}
              </div>
              <div className="text-sm text-muted-foreground">
                {getTimeGreeting()}, Admin
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-card-foreground mb-3">
              {config?.title}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
              {config?.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-green-700 font-medium">Partner Network Active</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={14} />
                <span>Last sync: 3 minutes ago</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Users" size={14} />
                <span>156 partner organizations</span>
              </div>
            </div>
          </div>

          <div className="mt-6 md:mt-0 md:ml-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
              <h3 className="text-sm font-semibold text-card-foreground mb-4">Partner Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Icon name="Share" size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-card-foreground">Share Dashboard</div>
                    <div className="text-xs text-muted-foreground">Send to partners</div>
                  </div>
                </button>
                
                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Icon name="MessageSquare" size={16} className="text-teal-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-card-foreground">Send Update</div>
                    <div className="text-xs text-muted-foreground">Broadcast message</div>
                  </div>
                </button>
                
                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <Icon name="Download" size={16} className="text-indigo-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-card-foreground">Export Report</div>
                    <div className="text-xs text-muted-foreground">For stakeholders</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Partner Engagement Status */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/80 rounded-lg p-4 border border-orange-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Icon name="TrendingUp" size={20} className="text-green-600" />
              </div>
              <div>
                <div className="text-lg font-semibold text-card-foreground">92%</div>
                <div className="text-sm text-muted-foreground">Partner Satisfaction</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 rounded-lg p-4 border border-orange-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Icon name="Activity" size={20} className="text-blue-600" />
              </div>
              <div>
                <div className="text-lg font-semibold text-card-foreground">8.2K</div>
                <div className="text-sm text-muted-foreground">Monthly Interactions</div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 rounded-lg p-4 border border-orange-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Icon name="Users" size={20} className="text-purple-600" />
              </div>
              <div>
                <div className="text-lg font-semibold text-card-foreground">67%</div>
                <div className="text-sm text-muted-foreground">Active Engagement</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
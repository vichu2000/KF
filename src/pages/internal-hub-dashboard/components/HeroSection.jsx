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
    internal: {
      badge: 'Internal Team',
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
      title: 'Internal Command Center',
      description: 'Monitor organizational performance, operational efficiency, and market insights in real-time.',
      icon: 'Shield',
      iconColor: 'text-blue-600'
    }
  };

  const config = roleConfig?.[userRole] || roleConfig?.internal;

  return (
    <div className="mb-12">
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-8">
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
                <span className="text-green-700 font-medium">All Systems Operational</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Clock" size={14} />
                <span>Last updated: 2 minutes ago</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name="Users" size={14} />
                <span>247 active users</span>
              </div>
            </div>
          </div>

          {/* Removed Quick Actions panel */}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
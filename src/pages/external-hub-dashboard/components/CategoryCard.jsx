import React from 'react';
import Icon from 'components/AppIcon';

const CategoryCard = ({ category }) => {
  const handleDashboardClick = (route) => {
    window.location.href = route;
  };

  const getShareIcon = (dashboardId) => {
    // External dashboards can be shared with partners
    return (
      <button
        onClick={(e) => {
          e?.stopPropagation();
          // Mock share functionality
          alert(`Sharing ${dashboardId} with partners`);
        }}
        className="p-1.5 hover:bg-muted rounded transition-colors opacity-0 group-hover:opacity-100"
        title="Share with partners"
      >
        <Icon name="Share" size={14} className="text-muted-foreground hover:text-primary" />
      </button>
    );
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-200">
      {/* Category Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className={`w-12 h-12 ${category?.color} rounded-xl flex items-center justify-center`}>
          <Icon name={category?.icon} size={24} className="text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-card-foreground">{category?.title}</h2>
          <p className="text-sm text-muted-foreground">{category?.description}</p>
        </div>
      </div>
      {/* Dashboard Count & Access Level */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Grid3x3" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {category?.dashboards?.length || 0} Dashboards
          </span>
        </div>
        <div className="flex items-center space-x-1 px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
          <Icon name="Shield" size={12} />
          <span>Partner Access</span>
        </div>
      </div>
      {/* Dashboard List */}
      <div className="space-y-4">
        {category?.dashboards?.map((dashboard) => (
          <div
            key={dashboard?.id}
            className="group border border-border rounded-lg p-4 hover:border-primary/50 hover:bg-muted/50 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium text-card-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {dashboard?.title}
                  </h3>
                  {getShareIcon(dashboard?.id)}
                </div>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {dashboard?.description}
                </p>
              </div>
            </div>

            {/* Metrics */}
            {dashboard?.metrics && (
              <div className="flex items-center space-x-4 mb-3">
                {Object.entries(dashboard?.metrics)?.map(([key, value]) => (
                  <div key={key} className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-xs text-muted-foreground capitalize">
                      {key}: <span className="font-medium text-card-foreground">{value}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Partner Access Indicators */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="Eye" size={12} />
                  <span>24 views today</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={12} />
                  <span>12 partners</span>
                </div>
              </div>
              <button
                onClick={() => handleDashboardClick(dashboard?.route)}
                className="inline-flex items-center space-x-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors opacity-0 group-hover:opacity-100"
              >
                <span>View</span>
                <Icon name="ExternalLink" size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Category Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <button className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <Icon name="UserPlus" size={16} />
            <span>Invite Partners</span>
          </button>
          <button className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <span>View All</span>
            <Icon name="ArrowRight" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
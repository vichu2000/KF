import React from 'react';
import Icon from 'components/AppIcon';

const HubToggle = ({ currentHub }) => {
  const toggleHub = (hub) => {
    if (hub === 'internal') {
      window.location.href = '/internal-hub-dashboard';
    } else {
      window.location.href = '/external-hub-dashboard';
    }
  };

  return (
    <div className="flex items-center justify-between bg-card border border-border rounded-xl p-4">
      <div className="flex items-center space-x-3">
        <Icon name="ToggleLeft" size={20} className="text-muted-foreground" />
        <span className="text-sm font-medium text-card-foreground">Hub View</span>
      </div>

      <div className="flex items-center bg-muted rounded-lg p-1">
        <button
          onClick={() => toggleHub('internal')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
            currentHub === 'internal' ?'bg-primary text-primary-foreground shadow-sm' :'text-muted-foreground hover:text-card-foreground hover:bg-background/50'
          }`}
        >
          <Icon name="Shield" size={16} />
          <span>Internal Hub</span>
        </button>
        
        <button
          onClick={() => toggleHub('external')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
            currentHub === 'external' ?'bg-primary text-primary-foreground shadow-sm' :'text-muted-foreground hover:text-card-foreground hover:bg-background/50'
          }`}
        >
          <Icon name="Globe" size={16} />
          <span>External Hub</span>
        </button>
      </div>

      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span>Admin Mode</span>
      </div>
    </div>
  );
};

export default HubToggle;
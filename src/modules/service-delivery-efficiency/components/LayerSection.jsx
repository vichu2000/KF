import React from 'react';
import Icon from '../../../components/AppIcon';

const LayerSection = ({ layer, title, description, kpis, mainVisual, alerts, supportingVisuals, headerColor, icon }) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className={`w-1 h-8 rounded-full ${headerColor}`}></div>
          <div>
            <h2 className="text-2xl font-light text-foreground flex items-center gap-2">
              {icon && <Icon name={icon} size={24} className={headerColor.replace('bg-', 'text-')} />}
              {title}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
      </div>

      {/* KPIs Grid - Zone 1 */}
      <div className="space-y-4">
        <div className="text-sm font-semibold text-muted-foreground uppercase">Key Performance Indicators</div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis && kpis.map((kpi) => (
            <div key={kpi.id} title={kpi.description}>
              {React.cloneElement(React.Children.only(
                <div>
                  {/* This will be replaced by KPICard in the parent */}
                </div>
              ), { kpi })}
            </div>
          ))}
        </div>
      </div>

      {/* Main Visual + Alerts - Zone 2 */}
      <div className="space-y-4">
        <div className="text-sm font-semibold text-muted-foreground uppercase">Analytics</div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {mainVisual}
          </div>
          <div className="lg:col-span-1">
            {alerts}
          </div>
        </div>
      </div>

      {/* Supporting Visuals - Zone 3+ */}
      {supportingVisuals && supportingVisuals.length > 0 && (
        <div className="space-y-6">
          <div className="text-sm font-semibold text-muted-foreground uppercase">Additional Insights</div>
          {supportingVisuals.map((visual, idx) => (
            <div key={idx}>
              {visual}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LayerSection;

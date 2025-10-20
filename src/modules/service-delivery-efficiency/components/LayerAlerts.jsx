import React from 'react';
import Icon from '../../../components/AppIcon';

const LayerAlerts = ({ layer = 'descriptive' }) => {
  const alertsByLayer = {
    descriptive: [
      { id: 1, type: 'critical', title: 'SLA Breach Alert', message: 'Partner A SLA dropped to 88% (threshold: 90%)', time: '2m ago', metric: 'SLA Compliance' },
      { id: 2, type: 'warning', title: 'Throughput Dip', message: 'Service volume declined 12% week-over-week', time: '15m ago', metric: 'Throughput' },
      { id: 3, type: 'info', title: 'Resolution Time Up', message: 'Avg resolution time increased from 2.1 to 2.4 days', time: '1h ago', metric: 'Resolution' }
    ],
    diagnostic: [
      { id: 1, type: 'critical', title: 'Root Cause Identified', message: 'Partner Delays account for 28% of SLA breaches', time: '3m ago', metric: 'Impact Factor' },
      { id: 2, type: 'warning', title: 'Variance Detected', message: 'Partner C shows 45% variance from expected performance', time: '22m ago', metric: 'Deviation Rate' },
      { id: 3, type: 'info', title: 'Correlation Found', message: 'System downtime correlates with 12% of delays', time: '1.5h ago', metric: 'Root-Cause Index' }
    ],
    predictive: [
      { id: 1, type: 'critical', title: 'Breach Risk High', message: 'Partner A predicted to breach SLA in next 7 days (72% confidence)', time: '5m ago', metric: 'Risk Index' },
      { id: 2, type: 'warning', title: 'Cost Forecast Alert', message: 'Predicted cost overrun of 8% in Q3', time: '30m ago', metric: 'Forecasted Cost' },
      { id: 3, type: 'info', title: 'Trend Shift', message: 'Forecast model updated with seasonal patterns', time: '2h ago', metric: 'Forecast SLA' }
    ],
    prescriptive: [
      { id: 1, type: 'critical', title: 'Action Required', message: 'Route 15% volume to Partner B to prevent breach', time: '2m ago', action: 'High Priority' },
      { id: 2, type: 'warning', title: 'Cost Optimization', message: 'Increase staffing by 20% to save 12% in cost', time: '18m ago', action: 'Medium Priority' },
      { id: 3, type: 'info', title: 'Scenario Evaluated', message: 'New optimization scenario shows 3.2% SLA improvement', time: '45m ago', action: 'Suggested' }
    ],
    cognitive: [
      { id: 1, type: 'critical', title: 'AI Action Approved', message: 'Volume rebalancing executed with 94% confidence', time: '1m ago', status: 'Completed' },
      { id: 2, type: 'warning', title: 'Learning Iteration', message: 'Model updated based on 48h of new data patterns', time: '25m ago', status: 'In Progress' },
      { id: 3, type: 'info', title: 'Feedback Received', message: 'Operator feedback incorporated into decision model', time: '1.2h ago', status: 'Processed' }
    ]
  };

  const alerts = alertsByLayer[layer] || [];

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical': return 'border-red-200 bg-red-50 text-red-900';
      case 'warning': return 'border-amber-200 bg-amber-50 text-amber-900';
      case 'info': return 'border-blue-200 bg-blue-50 text-blue-900';
      default: return 'border-gray-200 bg-gray-50 text-gray-900';
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical': return 'AlertTriangle';
      case 'warning': return 'AlertCircle';
      case 'info': return 'Info';
      default: return 'Info';
    }
  };

  return (
    <div className="w-full h-full bg-card border border-border rounded-xl p-6 flex flex-col">
      <div className="mb-4">
        <h3 className="text-lg font-medium text-foreground">Active Alerts</h3>
        <p className="text-sm text-muted-foreground">{alerts.length} alerts</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3">
        {alerts.map((alert) => (
          <div key={alert.id} className={`p-3 rounded-lg border-2 transition-all cursor-pointer hover:shadow-md ${getAlertColor(alert.type)}`}>
            <div className="flex items-start gap-3">
              <Icon name={getAlertIcon(alert.type)} size={18} className="flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-sm">{alert.title}</h4>
                  <span className="text-xs opacity-70 whitespace-nowrap flex-shrink-0">{alert.time}</span>
                </div>
                <p className="text-sm opacity-75 mt-1">{alert.message}</p>
                {(alert.metric || alert.action || alert.status) && (
                  <div className="mt-2 text-xs font-medium opacity-60">
                    {alert.metric && `Metric: ${alert.metric}`}
                    {alert.action && `Priority: ${alert.action}`}
                    {alert.status && `Status: ${alert.status}`}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full px-3 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
          View All Alerts
        </button>
      </div>
    </div>
  );
};

export default LayerAlerts;

import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CognitiveAITimeline = () => {
  const [expandedId, setExpandedId] = useState(null);

  const aiActions = [
    {
      id: 1,
      time: '14:32',
      action: 'Detected SLA Risk',
      description: 'Partner A approaching SLA threshold',
      status: 'completed',
      confidence: 94,
      recommendation: 'Route 12% volume to Partner B',
      impact: '+2.3% SLA improvement'
    },
    {
      id: 2,
      time: '14:45',
      action: 'Optimization Applied',
      description: 'Executed volume rebalancing',
      status: 'completed',
      confidence: 88,
      recommendation: 'Monitor for 24h',
      impact: '+1.8% throughput'
    },
    {
      id: 3,
      time: '15:02',
      action: 'Monitoring Alert',
      description: 'Anomaly detected in Partner C resolution time',
      status: 'in_progress',
      confidence: 82,
      recommendation: 'Schedule partner call',
      impact: 'Pending'
    },
    {
      id: 4,
      time: '15:15',
      action: 'Learning Loop',
      description: 'Updated forecast model with new patterns',
      status: 'pending',
      confidence: 76,
      recommendation: 'Validation required',
      impact: 'Pending validation'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-emerald-50 border-emerald-200 text-emerald-900';
      case 'in_progress': return 'bg-blue-50 border-blue-200 text-blue-900';
      case 'pending': return 'bg-amber-50 border-amber-200 text-amber-900';
      default: return 'bg-gray-50 border-gray-200 text-gray-900';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'Check';
      case 'in_progress': return 'Clock';
      case 'pending': return 'AlertCircle';
      default: return 'Info';
    }
  };

  return (
    <div className="w-full bg-card border border-border rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-foreground">AI Agent Action Timeline</h3>
        <p className="text-sm text-muted-foreground">Real-time AI decisions and recommendations</p>
      </div>

      <div className="space-y-3">
        {aiActions.map((action, index) => (
          <div key={action.id}>
            {/* Timeline connector */}
            {index !== aiActions.length - 1 && (
              <div className="absolute left-7 top-full h-8 w-0.5 bg-border"></div>
            )}

            <button
              onClick={() => setExpandedId(expandedId === action.id ? null : action.id)}
              className={`w-full p-4 rounded-lg border-2 transition-all cursor-pointer ${getStatusColor(action.status)}`}
            >
              <div className="flex items-start gap-3">
                {/* Timeline dot */}
                <div className="flex flex-col items-center gap-2 mt-0.5">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    action.status === 'completed' ? 'bg-emerald-600 border-emerald-600' :
                    action.status === 'in_progress' ? 'bg-blue-600 border-blue-600' :
                    'bg-amber-600 border-amber-600'
                  }`}>
                    <Icon name={getStatusIcon(action.status)} size={12} className="text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-left">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{action.action}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-white bg-opacity-50">{action.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium opacity-75">{action.confidence}% confidence</span>
                      <Icon name="ChevronDown" size={16} className={`transition-transform ${expandedId === action.id ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                  <p className="text-sm opacity-75">{action.description}</p>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedId === action.id && (
                <div className="mt-4 pt-4 border-t border-current border-opacity-20 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-white bg-opacity-50 rounded-lg">
                      <span className="text-xs font-semibold opacity-75">Recommendation</span>
                      <p className="text-sm font-medium mt-1">{action.recommendation}</p>
                    </div>
                    <div className="p-3 bg-white bg-opacity-50 rounded-lg">
                      <span className="text-xs font-semibold opacity-75">Predicted Impact</span>
                      <p className="text-sm font-medium mt-1">{action.impact}</p>
                    </div>
                  </div>
                  
                  {action.status === 'completed' && (
                    <div className="flex gap-2">
                      <button className="flex-1 px-3 py-2 text-sm font-medium bg-white bg-opacity-60 rounded hover:bg-opacity-100 transition-all">
                        View Details
                      </button>
                      <button className="flex-1 px-3 py-2 text-sm font-medium bg-white bg-opacity-60 rounded hover:bg-opacity-100 transition-all">
                        Feedback
                      </button>
                    </div>
                  )}
                </div>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-border grid grid-cols-4 gap-3">
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-600">12</div>
          <p className="text-xs text-muted-foreground">Completed</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">3</div>
          <p className="text-xs text-muted-foreground">In Progress</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-amber-600">1</div>
          <p className="text-xs text-muted-foreground">Pending</p>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-600">8.4%</div>
          <p className="text-xs text-muted-foreground">Avg Success</p>
        </div>
      </div>
    </div>
  );
};

export default CognitiveAITimeline;

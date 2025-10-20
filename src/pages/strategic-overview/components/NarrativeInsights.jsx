import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NarrativeInsights = () => {
  const [activeTab, setActiveTab] = useState('insights');

  const insights = [
    {
      id: 1,
      type: 'success',
      title: 'Exceptional Q4 Performance',
      content: `Platform adoption exceeded targets by 18%, driven by enhanced user experience and strategic partner integrations.`,
      timestamp: '2 minutes ago',
      confidence: 94,
      priority: 'high'
    },
    {
      id: 2,
      type: 'opportunity',
      title: 'Northern Emirates Growth',
      content: `34% increase in SME applications suggests significant market potential. Consider expanding regional programs.`,
      timestamp: '15 minutes ago',
      confidence: 87,
      priority: 'medium'
    },
    {
      id: 3,
      type: 'warning',
      title: 'Processing Time Alert',
      content: `Application processing times increased 12% this month. May impact customer satisfaction and competitive position.`,
      timestamp: '1 hour ago',
      confidence: 91,
      priority: 'high'
    }
  ];

  const alerts = [
    {
      id: 1,
      severity: 'high',
      title: 'ROI Threshold Exceeded',
      message: 'Program ROI surpassed 165% target',
      metric: '168%',
      timestamp: '5 minutes ago'
    },
    {
      id: 2,
      severity: 'medium',
      title: 'Partner Activity Spike',
      message: 'Unusual increase in partner engagement',
      metric: '+23%',
      timestamp: '12 minutes ago'
    },
    {
      id: 3,
      severity: 'low',
      title: 'Seasonal Pattern Confirmed',
      message: 'Q4 applications following projection',
      metric: '+15%',
      timestamp: '25 minutes ago'
    }
  ];

  const getInsightIcon = (type) => {
    switch (type) {
      case 'success':
        return { name: 'CheckCircle', color: 'text-emerald-600 bg-emerald-50' };
      case 'warning':
        return { name: 'AlertTriangle', color: 'text-amber-600 bg-amber-50' };
      case 'opportunity':
        return { name: 'TrendingUp', color: 'text-blue-600 bg-blue-50' };
      default:
        return { name: 'Info', color: 'text-gray-600 bg-gray-50' };
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'border-l-red-400 bg-red-50';
      case 'medium':
        return 'border-l-amber-400 bg-amber-50';
      case 'low':
        return 'border-l-emerald-400 bg-emerald-50';
      default:
        return 'border-l-gray-300 bg-gray-50';
    }
  };

  const tabs = [
    { key: 'insights', label: 'AI Insights', count: insights?.length },
    { key: 'alerts', label: 'Alerts', count: alerts?.length }
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 h-full">
      {/* Clean Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-1">
          <h3 className="text-xl font-semibold text-gray-900">Executive Intelligence</h3>
          <p className="text-sm text-gray-600">AI-powered insights and alerts</p>
        </div>
        
        <Button variant="outline" size="sm" iconName="Settings" iconPosition="left">
          Configure
        </Button>
      </div>

      {/* Clean Tab Navigation */}
      <div className="flex bg-gray-50 rounded-xl p-1 mb-8">
        {tabs?.map((tab) => (
          <button
            key={tab?.key}
            onClick={() => setActiveTab(tab?.key)}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all flex-1 ${
              activeTab === tab?.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>{tab?.label}</span>
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === tab?.key ? 'bg-gray-100 text-gray-700' : 'bg-gray-200 text-gray-600'
            }`}>
              {tab?.count}
            </span>
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activeTab === 'insights' && insights?.map((insight) => {
          const iconConfig = getInsightIcon(insight?.type);
          return (
            <div key={insight?.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconConfig?.color}`}>
                  <Icon name={iconConfig?.name} size={18} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900 text-sm">{insight?.title}</h4>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Icon name="Zap" size={12} className="text-amber-500" />
                        <span className="text-xs text-gray-600">{insight?.confidence}%</span>
                      </div>
                      <span className="text-xs text-gray-500">{insight?.timestamp}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-700 leading-relaxed mb-4">
                    {insight?.content}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                      insight?.priority === 'high' ?'bg-red-100 text-red-700' 
                        : insight?.priority === 'medium' ?'bg-amber-100 text-amber-700' :'bg-gray-100 text-gray-700'
                    }`}>
                      {insight?.priority?.toUpperCase()} PRIORITY
                    </span>
                    
                    <button className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 transition-colors">
                      <Icon name="ExternalLink" size={12} />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {activeTab === 'alerts' && alerts?.map((alert) => (
          <div key={alert?.id} className={`border-l-4 rounded-xl p-6 ${getSeverityColor(alert?.severity)}`}>
            <div className="flex items-start justify-between mb-3">
              <h4 className="font-semibold text-gray-900 text-sm">{alert?.title}</h4>
              <span className="text-xs text-gray-500">{alert?.timestamp}</span>
            </div>
            
            <p className="text-sm text-gray-700 mb-4">{alert?.message}</p>
            
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-gray-900">{alert?.metric}</span>
              <Button variant="outline" size="sm" iconName="ArrowRight" iconPosition="right">
                Review
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Clean Footer */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span>AI analysis engine active</span>
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
            View all insights →
          </button>
        </div>
      </div>
    </div>
  );
};

export default NarrativeInsights;
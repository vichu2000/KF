import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StrategicMetricsChart = () => {
  const [selectedMetrics, setSelectedMetrics] = useState(['roi', 'adoption', 'engagement']);
  const [timeRange, setTimeRange] = useState('6M');

  const chartData = [
    {
      month: 'Jul',
      roi: 145,
      adoption: 78,
      engagement: 82,
      smeCount: 1250,
      ecosystemHealth: 85
    },
    {
      month: 'Aug',
      roi: 152,
      adoption: 82,
      engagement: 79,
      smeCount: 1320,
      ecosystemHealth: 87
    },
    {
      month: 'Sep',
      roi: 148,
      adoption: 85,
      engagement: 84,
      smeCount: 1380,
      ecosystemHealth: 89
    },
    {
      month: 'Oct',
      roi: 156,
      adoption: 88,
      engagement: 87,
      smeCount: 1450,
      ecosystemHealth: 91
    },
    {
      month: 'Nov',
      roi: 162,
      adoption: 91,
      engagement: 89,
      smeCount: 1520,
      ecosystemHealth: 93
    },
    {
      month: 'Dec',
      roi: 168,
      adoption: 94,
      engagement: 92,
      smeCount: 1580,
      ecosystemHealth: 95
    }
  ];

  const metrics = [
    { key: 'roi', label: 'Program ROI', color: '#1E40AF', unit: '%' },
    { key: 'adoption', label: 'Platform Adoption', color: '#059669', unit: '%' },
    { key: 'engagement', label: 'Partner Engagement', color: '#D97706', unit: '%' },
    { key: 'smeCount', label: 'Active SMEs', color: '#DC2626', unit: '' },
    { key: 'ecosystemHealth', label: 'Ecosystem Health', color: '#7C3AED', unit: '%' }
  ];

  const timeRanges = [
    { key: '3M', label: '3M' },
    { key: '6M', label: '6M' },
    { key: '1Y', label: '1Y' },
    { key: '2Y', label: '2Y' }
  ];

  const toggleMetric = (metricKey) => {
    if (selectedMetrics?.length === 1 && selectedMetrics?.includes(metricKey)) return; // Keep at least one
    
    setSelectedMetrics(prev => 
      prev?.includes(metricKey) 
        ? prev?.filter(m => m !== metricKey)
        : [...prev, metricKey]
    );
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-lg">
          <p className="font-medium text-gray-900 mb-3">{label}</p>
          {payload?.map((entry) => {
            const metric = metrics?.find(m => m?.key === entry?.dataKey);
            return (
              <div key={entry?.dataKey} className="flex items-center justify-between gap-6 mb-2 last:mb-0">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry?.color }}
                  />
                  <span className="text-sm text-gray-600">{metric?.label}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {entry?.value}{metric?.unit}
                </span>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8">
      {/* Clean Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
        <div className="space-y-1">
          <h3 className="text-xl font-semibold text-gray-900">Strategic Metrics Trends</h3>
          <p className="text-sm text-gray-600">Multi-dimensional performance tracking</p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Clean Time Range Selector */}
          <div className="flex items-center bg-gray-50 rounded-xl p-1">
            {timeRanges?.map((range) => (
              <button
                key={range?.key}
                onClick={() => setTimeRange(range?.key)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  timeRange === range?.key
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {range?.label}
              </button>
            ))}
          </div>
          
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export
          </Button>
        </div>
      </div>

      {/* Clean Metric Toggles */}
      <div className="flex flex-wrap gap-3 mb-8">
        {metrics?.map((metric) => (
          <button
            key={metric?.key}
            onClick={() => toggleMetric(metric?.key)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
              selectedMetrics?.includes(metric?.key)
                ? 'border-gray-300 bg-white text-gray-900 shadow-sm'
                : 'border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: metric?.color }}
            />
            <span>{metric?.label}</span>
            {selectedMetrics?.includes(metric?.key) && (
              <Icon name="Check" size={14} className="text-gray-600" />
            )}
          </button>
        ))}
      </div>

      {/* Clean Chart */}
      <div className="h-80 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis 
              dataKey="month" 
              stroke="#9CA3AF"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            
            {selectedMetrics?.map((metricKey) => {
              const metric = metrics?.find(m => m?.key === metricKey);
              return (
                <Line
                  key={metricKey}
                  type="monotone"
                  dataKey={metricKey}
                  stroke={metric?.color}
                  strokeWidth={3}
                  dot={{ fill: metric?.color, strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 7, stroke: metric?.color, strokeWidth: 2, fill: 'white' }}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Clean Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span>Live data • Updated 2 minutes ago</span>
        </div>
        <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
          <Icon name="Maximize2" size={16} />
          <span>Full screen</span>
        </button>
      </div>
    </div>
  );
};

export default StrategicMetricsChart;
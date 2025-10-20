import React from 'react';
import Icon from '../../../components/AppIcon';

const KPICard = ({ 
  title, 
  value, 
  unit = '', 
  trend, 
  trendValue, 
  sparklineData = [], 
  threshold = 'normal',
  description,
  icon
}) => {
  const getThresholdColor = () => {
    switch (threshold) {
      case 'excellent':
        return 'border-emerald-200 bg-emerald-50 text-emerald-900';
      case 'good':
        return 'border-blue-200 bg-blue-50 text-blue-900';
      case 'warning':
        return 'border-amber-200 bg-amber-50 text-amber-900';
      case 'critical':
        return 'border-red-200 bg-red-50 text-red-900';
      default:
        return 'border-gray-200 bg-white text-gray-900';
    }
  };

  const getTrendColor = () => {
    return trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-gray-500';
  };

  const getIconBgColor = () => {
    switch (threshold) {
      case 'excellent':
        return 'bg-emerald-100 text-emerald-600';
      case 'good':
        return 'bg-blue-100 text-blue-600';
      case 'warning':
        return 'bg-amber-100 text-amber-600';
      case 'critical':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const generateSparklinePath = () => {
    if (!sparklineData?.length) return '';
    
    const width = 60;
    const height = 16;
    const max = Math.max(...sparklineData);
    const min = Math.min(...sparklineData);
    const range = max - min || 1;
    
    return sparklineData?.map((value, index) => {
        const x = (index / (sparklineData?.length - 1)) * width;
        const y = height - ((value - min) / range) * height;
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })?.join(' ');
  };

  return (
    <div className={`p-6 rounded-2xl border-2 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${getThresholdColor()}`}>
      {/* Clean Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {icon && (
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getIconBgColor()}`}>
              <Icon name={icon} size={20} />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm tracking-tight line-clamp-2">{title}</h3>
          </div>
        </div>
        
        {/* Clean Sparkline */}
        {sparklineData?.length > 0 && (
          <div className="w-16 h-4">
            <svg width="60" height="16" className="overflow-visible">
              <path
                d={generateSparklinePath()}
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                className="opacity-60"
              />
            </svg>
          </div>
        )}
      </div>
      
      {/* Clean Value Display */}
      <div className="space-y-3">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-light tracking-tight">{value}</span>
          {unit && <span className="text-sm text-current opacity-60">{unit}</span>}
        </div>
        
        {/* Clean Trend */}
        {trend && trendValue && (
          <div className={`flex items-center gap-2 ${getTrendColor()}`}>
            <Icon 
              name={trend === 'up' ? 'TrendingUp' : trend === 'down' ? 'TrendingDown' : 'Minus'} 
              size={14} 
            />
            <span className="text-sm font-medium">{trendValue}</span>
            <span className="text-xs opacity-60">vs last period</span>
          </div>
        )}
        
        {/* Clean Description */}
        {description && (
          <p className="text-xs opacity-75 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default KPICard;
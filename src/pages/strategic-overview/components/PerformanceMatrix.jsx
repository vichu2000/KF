import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PerformanceMatrix = () => {
  const [selectedView, setSelectedView] = useState('effectiveness');
  const [hoveredCell, setHoveredCell] = useState(null);

  const matrixData = [
    {
      sector: 'Technology',
      programs: {
        'Khalifa Fund': { effectiveness: 92, roi: 168, participation: 245, growth: 23 },
        'Innovation Fund': { effectiveness: 88, roi: 156, participation: 189, growth: 18 },
        'SME Hub': { effectiveness: 85, roi: 142, participation: 167, growth: 15 }
      }
    },
    {
      sector: 'Healthcare',
      programs: {
        'Khalifa Fund': { effectiveness: 89, roi: 145, participation: 198, growth: 21 },
        'Innovation Fund': { effectiveness: 91, roi: 162, participation: 156, growth: 19 },
        'SME Hub': { effectiveness: 87, roi: 138, participation: 134, growth: 16 }
      }
    },
    {
      sector: 'Manufacturing',
      programs: {
        'Khalifa Fund': { effectiveness: 86, roi: 134, participation: 167, growth: 14 },
        'Innovation Fund': { effectiveness: 83, roi: 128, participation: 145, growth: 12 },
        'SME Hub': { effectiveness: 88, roi: 149, participation: 178, growth: 17 }
      }
    },
    {
      sector: 'Services',
      programs: {
        'Khalifa Fund': { effectiveness: 84, roi: 129, participation: 234, growth: 13 },
        'Innovation Fund': { effectiveness: 87, roi: 141, participation: 198, growth: 16 },
        'SME Hub': { effectiveness: 85, roi: 135, participation: 156, growth: 14 }
      }
    },
    {
      sector: 'Retail',
      programs: {
        'Khalifa Fund': { effectiveness: 81, roi: 122, participation: 189, growth: 11 },
        'Innovation Fund': { effectiveness: 79, roi: 118, participation: 167, growth: 9 },
        'SME Hub': { effectiveness: 83, roi: 126, participation: 145, growth: 12 }
      }
    }
  ];

  const programs = ['Khalifa Fund', 'Innovation Fund', 'SME Hub'];
  
  const viewOptions = [
    { key: 'effectiveness', label: 'Effectiveness', unit: '%', icon: 'Target' },
    { key: 'roi', label: 'ROI', unit: '%', icon: 'TrendingUp' },
    { key: 'participation', label: 'Participation', unit: '', icon: 'Users' },
    { key: 'growth', label: 'Growth', unit: '%', icon: 'BarChart3' }
  ];

  const getHeatmapColor = (value, metric) => {
    let intensity;
    switch (metric) {
      case 'effectiveness':
        intensity = (value - 75) / 20;
        break;
      case 'roi':
        intensity = (value - 110) / 60;
        break;
      case 'participation':
        intensity = (value - 130) / 120;
        break;
      case 'growth':
        intensity = (value - 8) / 16;
        break;
      default:
        intensity = 0.5;
    }
    
    intensity = Math.max(0, Math.min(1, intensity));
    
    // Clean color scheme
    if (intensity >= 0.8) return 'bg-emerald-500 text-white';
    if (intensity >= 0.6) return 'bg-emerald-400 text-white';
    if (intensity >= 0.4) return 'bg-amber-400 text-white';
    if (intensity >= 0.2) return 'bg-amber-300 text-gray-900';
    return 'bg-red-300 text-gray-900';
  };

  const formatValue = (value, metric) => {
    switch (metric) {
      case 'participation':
        return value?.toLocaleString();
      default:
        return `${value}%`;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8">
      {/* Clean Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
        <div className="space-y-1">
          <h3 className="text-xl font-semibold text-gray-900">Program Performance Matrix</h3>
          <p className="text-sm text-gray-600">Sector-wise effectiveness visualization</p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Clean View Options */}
          <div className="flex items-center bg-gray-50 rounded-xl p-1">
            {viewOptions?.map((option) => (
              <button
                key={option?.key}
                onClick={() => setSelectedView(option?.key)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  selectedView === option?.key
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon name={option?.icon} size={14} />
                <span>{option?.label}</span>
              </button>
            ))}
          </div>
          
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export
          </Button>
        </div>
      </div>

      {/* Clean Matrix */}
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Clean Header Row */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="text-sm font-semibold text-gray-900 py-3">Sector</div>
            {programs?.map((program) => (
              <div key={program} className="text-sm font-semibold text-center text-gray-900 py-3">
                {program}
              </div>
            ))}
          </div>

          {/* Clean Matrix Body */}
          <div className="space-y-3">
            {matrixData?.map((row) => (
              <div key={row?.sector} className="grid grid-cols-4 gap-4">
                <div className="flex items-center py-4 text-sm font-medium text-gray-900">
                  {row?.sector}
                </div>
                
                {programs?.map((program) => {
                  const value = row?.programs?.[program]?.[selectedView];
                  const cellKey = `${row?.sector}-${program}`;
                  
                  return (
                    <div
                      key={program}
                      className={`relative p-4 rounded-xl text-center cursor-pointer transition-all duration-200 ${getHeatmapColor(value, selectedView)} ${
                        hoveredCell === cellKey ? 'scale-105 shadow-lg z-10' : ''
                      }`}
                      onMouseEnter={() => setHoveredCell(cellKey)}
                      onMouseLeave={() => setHoveredCell(null)}
                    >
                      <div className="text-lg font-bold">
                        {formatValue(value, selectedView)}
                      </div>
                      
                      {/* Clean Tooltip */}
                      {hoveredCell === cellKey && (
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-3 bg-white border border-gray-200 rounded-xl p-4 shadow-xl z-20 min-w-56">
                          <div className="text-sm font-semibold text-gray-900 mb-3">
                            {row?.sector} • {program}
                          </div>
                          <div className="space-y-2">
                            {viewOptions?.map((option) => (
                              <div key={option?.key} className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">{option?.label}</span>
                                <span className="text-sm font-semibold text-gray-900">
                                  {formatValue(row?.programs?.[program]?.[option?.key], option?.key)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Legend */}
      <div className="mt-8 pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium text-gray-900">Performance Scale</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-300 rounded"></div>
                <span className="text-sm text-gray-600">Low</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-amber-400 rounded"></div>
                <span className="text-sm text-gray-600">Medium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                <span className="text-sm text-gray-600">High</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Icon name="MousePointer" size={16} />
            <span>Hover for details</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMatrix;
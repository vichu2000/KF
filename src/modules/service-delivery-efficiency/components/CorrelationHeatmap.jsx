import React from 'react';

const CorrelationHeatmap = () => {
  const metrics = ['SLA', 'Throughput', 'Resolution', 'Cost', 'Partner Var.', 'System Uptime'];
  
  // Correlation matrix (simplified 6x6)
  const correlations = [
    [1.0, 0.82, -0.71, -0.65, 0.58, 0.89],
    [0.82, 1.0, -0.64, -0.58, 0.51, 0.76],
    [-0.71, -0.64, 1.0, 0.73, -0.45, -0.68],
    [-0.65, -0.58, 0.73, 1.0, -0.39, -0.62],
    [0.58, 0.51, -0.45, -0.39, 1.0, 0.55],
    [0.89, 0.76, -0.68, -0.62, 0.55, 1.0]
  ];

  const getColor = (value) => {
    if (value > 0.7) return 'bg-emerald-600';
    if (value > 0.4) return 'bg-emerald-400';
    if (value > 0) return 'bg-emerald-200';
    if (value > -0.4) return 'bg-red-200';
    if (value > -0.7) return 'bg-red-400';
    return 'bg-red-600';
  };

  const getTextColor = (value) => {
    return Math.abs(value) > 0.5 ? 'text-white' : 'text-gray-900';
  };

  return (
    <div className="w-full bg-card border border-border rounded-xl p-6">
      <div className="mb-4">
        <h3 className="text-lg font-medium text-foreground">Correlation Matrix</h3>
        <p className="text-sm text-muted-foreground">Metric relationships and dependencies</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="p-2 text-xs font-semibold text-foreground text-right"></th>
              {metrics.map((metric, i) => (
                <th key={i} className="p-2 text-xs font-semibold text-foreground text-center w-16">
                  <div className="transform -rotate-45 origin-center whitespace-nowrap text-center h-12 flex items-end justify-center">
                    {metric}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {correlations.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="p-2 text-xs font-semibold text-foreground text-right pr-4">{metrics[rowIndex]}</td>
                {row.map((value, colIndex) => (
                  <td key={colIndex} className="p-1">
                    <div className={`w-16 h-16 flex items-center justify-center rounded text-sm font-semibold transition-all cursor-pointer hover:shadow-md ${getColor(value)} ${getTextColor(value)}`}>
                      {value.toFixed(2)}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-600 rounded"></div>
          <span>Strong Positive (&gt;0.7)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-300 rounded"></div>
          <span>Neutral (≈0)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-600 rounded"></div>
          <span>Strong Negative (&lt;-0.7)</span>
        </div>
      </div>
    </div>
  );
};

export default CorrelationHeatmap;

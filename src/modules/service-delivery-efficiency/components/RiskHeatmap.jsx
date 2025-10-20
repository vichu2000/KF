import React from 'react';

const RiskHeatmap = () => {
  const partners = ['Partner A', 'Partner B', 'Partner C', 'Partner D', 'Partner E'];
  const timeframes = ['1 Week', '2 Weeks', '1 Month', '2 Months', '3 Months'];
  
  const riskData = [
    [85, 78, 65, 52, 38],
    [42, 38, 32, 25, 18],
    [68, 61, 48, 35, 22],
    [35, 31, 28, 22, 15],
    [52, 46, 39, 28, 18]
  ];

  const getRiskColor = (risk) => {
    if (risk >= 70) return 'bg-red-600 text-white';
    if (risk >= 50) return 'bg-amber-500 text-white';
    if (risk >= 30) return 'bg-yellow-400 text-gray-900';
    return 'bg-emerald-500 text-white';
  };

  return (
    <div className="w-full bg-card border border-border rounded-xl p-6">
      <div className="mb-4">
        <h3 className="text-lg font-medium text-foreground">SLA Breach Risk Heatmap</h3>
        <p className="text-sm text-muted-foreground">Predicted breach probability (%) by partner and timeframe</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-max">
          <thead>
            <tr>
              <th className="p-3 text-xs font-semibold text-foreground text-left"></th>
              {timeframes.map((tf, i) => (
                <th key={i} className="p-3 text-xs font-semibold text-foreground text-center">{tf}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {riskData.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="p-3 text-xs font-semibold text-foreground text-left whitespace-nowrap">{partners[rowIndex]}</td>
                {row.map((risk, colIndex) => (
                  <td key={colIndex} className="p-2">
                    <div className={`px-3 py-2 rounded text-sm font-bold text-center transition-all cursor-pointer hover:shadow-md ${getRiskColor(risk)}`}>
                      {risk}%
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
          <div className="w-4 h-4 bg-red-600 rounded"></div>
          <span>High Risk (≥70%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500 rounded"></div>
          <span>Medium Risk (50-69%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-400 rounded"></div>
          <span>Low Risk (30-49%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-500 rounded"></div>
          <span>Very Low (&lt;30%)</span>
        </div>
      </div>
    </div>
  );
};

export default RiskHeatmap;

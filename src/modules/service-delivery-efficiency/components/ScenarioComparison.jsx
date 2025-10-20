import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const ScenarioComparison = () => {
  const scenarios = [
    { name: 'Baseline', sla: 94, cost: 100, efficiency: 82, roi: 0, savings: 0 },
    { name: 'Low', sla: 94.5, cost: 95, efficiency: 85, roi: 4, savings: 50000 },
    { name: 'Medium', sla: 96, cost: 88, efficiency: 89, roi: 8, savings: 120000 },
    { name: 'Aggressive', sla: 97.5, cost: 78, efficiency: 94, roi: 14, savings: 220000 }
  ];

  return (
    <div className="w-full bg-card border border-border rounded-xl p-6 space-y-6">
      <div>
        <h3 className="text-lg font-medium text-foreground mb-1">Scenario Comparison</h3>
        <p className="text-sm text-muted-foreground">Trade-off analysis across optimization levels</p>
      </div>

      {/* Chart */}
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={scenarios} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }}
              cursor={{ fill: 'rgba(0,0,0,0.05)' }}
            />
            <Legend />
            <Bar dataKey="sla" fill="var(--color-primary)" name="SLA %" />
            <Bar dataKey="efficiency" fill="var(--color-secondary)" name="Efficiency %" />
            <Bar dataKey="roi" fill="var(--color-success)" name="ROI (months)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Scenario Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {scenarios.map((scenario, idx) => (
          <div key={idx} className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
            idx === 2 
              ? 'border-primary bg-primary bg-opacity-5 ring-2 ring-primary ring-opacity-20' 
              : 'border-border hover:border-primary hover:border-opacity-50'
          }`}>
            <div className="mb-3">
              <h4 className="font-semibold text-foreground">{scenario.name}</h4>
              {idx === 2 && <span className="text-xs font-medium text-primary">Recommended</span>}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">SLA Target</span>
                <span className="font-semibold text-foreground">{scenario.sla}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Cost Index</span>
                <span className="font-semibold text-foreground">{scenario.cost}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Efficiency</span>
                <span className="font-semibold text-foreground">{scenario.efficiency}%</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-muted-foreground">Annual Savings</span>
                <span className="font-bold text-emerald-600">${(scenario.savings / 1000).toFixed(0)}k</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decision Matrix */}
      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-semibold text-foreground mb-3">Trade-off Highlights</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
            <div className="flex items-start gap-2">
              <Icon name="TrendingUp" size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-emerald-900">Best SLA Improvement</p>
                <p className="text-xs text-emerald-700 mt-0.5">Aggressive scenario: +3.5% SLA</p>
              </div>
            </div>
          </div>
          
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-2">
              <Icon name="Zap" size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900">Fastest ROI</p>
                <p className="text-xs text-blue-700 mt-0.5">Medium scenario: 8 months payback</p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-start gap-2">
              <Icon name="Banknote" size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-900">Max Savings</p>
                <p className="text-xs text-amber-700 mt-0.5">Aggressive: $220k annual</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScenarioComparison;

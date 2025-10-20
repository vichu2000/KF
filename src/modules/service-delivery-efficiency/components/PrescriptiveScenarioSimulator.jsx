import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const PrescriptiveScenarioSimulator = () => {
  const [resources, setResources] = useState(50);
  const [budget, setBudget] = useState(60);
  const [staffing, setStaffing] = useState(45);

  // Simple calculation model
  const calculateMetrics = () => {
    const baselineEff = 82;
    const efficiencyGain = (resources / 100) * 15 + (staffing / 100) * 10;
    const costSaving = (budget / 100) * 25;
    const slaImprovement = (resources / 100) * 8 + (staffing / 100) * 5;

    return {
      efficiency: Math.min(100, baselineEff + efficiencyGain),
      cost: Math.max(0, 100 - costSaving),
      sla: Math.min(100, 94 + slaImprovement),
      roi: Math.round((efficiencyGain + costSaving) / ((100 - budget) / 10 || 1))
    };
  };

  const metrics = calculateMetrics();

  return (
    <div className="w-full bg-card border border-border rounded-xl p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-foreground">Scenario Simulator</h3>
        <p className="text-sm text-muted-foreground">Adjust levers to see impact on key metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Sliders */}
        <div className="space-y-6">
          {/* Resources Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Icon name="Cpu" size={16} className="text-blue-600" />
                Resource Allocation
              </label>
              <span className="text-sm font-semibold text-blue-600">{resources}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={resources}
              onChange={(e) => setResources(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <p className="text-xs text-muted-foreground mt-1">Additional IT, automation, infrastructure</p>
          </div>

          {/* Budget Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Icon name="Banknote" size={16} className="text-emerald-600" />
                Budget Increase
              </label>
              <span className="text-sm font-semibold text-emerald-600">{budget}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <p className="text-xs text-muted-foreground mt-1">Additional operational budget</p>
          </div>

          {/* Staffing Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Icon name="Users" size={16} className="text-purple-600" />
                Staffing Increase
              </label>
              <span className="text-sm font-semibold text-purple-600">{staffing}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={staffing}
              onChange={(e) => setStaffing(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
            <p className="text-xs text-muted-foreground mt-1">Headcount and training hours</p>
          </div>
        </div>

        {/* Right: Impact Preview */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border-2 border-emerald-200 bg-emerald-50">
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs font-semibold text-emerald-900 uppercase">Efficiency Gain</span>
              <Icon name="TrendingUp" size={16} className="text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-emerald-900">{metrics.efficiency.toFixed(0)}%</div>
            <p className="text-xs text-emerald-700 mt-1">+{(metrics.efficiency - 82).toFixed(1)}pp from baseline</p>
          </div>

          <div className="p-4 rounded-lg border-2 border-blue-200 bg-blue-50">
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs font-semibold text-blue-900 uppercase">Cost Index</span>
              <Icon name="BarChart3" size={16} className="text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-blue-900">{metrics.cost.toFixed(0)}</div>
            <p className="text-xs text-blue-700 mt-1">Cost baseline = 100</p>
          </div>

          <div className="p-4 rounded-lg border-2 border-purple-200 bg-purple-50">
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs font-semibold text-purple-900 uppercase">SLA Target</span>
              <Icon name="Target" size={16} className="text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-purple-900">{metrics.sla.toFixed(0)}%</div>
            <p className="text-xs text-purple-700 mt-1">+{(metrics.sla - 94).toFixed(1)}pp improvement</p>
          </div>

          <div className="p-4 rounded-lg border-2 border-amber-200 bg-amber-50">
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs font-semibold text-amber-900 uppercase">ROI (Months)</span>
              <Icon name="Zap" size={16} className="text-amber-600" />
            </div>
            <div className="text-2xl font-bold text-amber-900">{metrics.roi > 0 ? metrics.roi : '∞'}</div>
            <p className="text-xs text-amber-700 mt-1">Payback period</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 pt-4 border-t border-border flex gap-3">
        <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity text-sm">
          Save Scenario
        </button>
        <button className="flex-1 px-4 py-2 border border-border bg-card text-foreground rounded-lg font-medium hover:bg-muted transition-colors text-sm">
          Compare Scenarios
        </button>
      </div>
    </div>
  );
};

export default PrescriptiveScenarioSimulator;

import { PRIORITY } from '../../../lib/layers/merge';

export function selectDescriptiveKPIs(filters) {
  return [
    { title: 'SLA Compliance %', value: '96.2', unit: '%', trend: 'up', trendValue: '+1.8%', threshold: 'excellent', description: 'On-time services / total services; compares to baseline period', icon: 'CheckCircle', sparklineData: [94,95,95.8,96,96.2], target: 98, targetStatus: 'approaching' },
    { title: 'Delivery Throughput', value: '2,847', unit: 'services/month', trend: 'up', trendValue: '+347', threshold: 'excellent', description: 'Completed services in period; Δ vs baseline', icon: 'TrendingUp', sparklineData: [2200,2350,2500,2650,2750,2847], target: 3000, targetStatus: 'approaching' },
    { title: 'Avg Resolution Time', value: '4.2', unit: 'days', trend: 'down', trendValue: '-0.8d', threshold: 'excellent', description: 'Avg(TAT complete − request); lower is better', icon: 'Clock', sparklineData: [5.8,5.2,4.9,4.6,4.4,4.2], target: 3.5, targetStatus: 'approaching' },
    { title: 'CSAT', value: '4.6', unit: '/5.0', trend: 'up', trendValue: '+0.2', threshold: 'excellent', description: 'Avg post-service satisfaction score', icon: 'Heart', sparklineData: [4.1,4.2,4.3,4.4,4.5,4.6], target: 4.8, targetStatus: 'on-track' },
    { title: 'Cost per Service', value: '£124', unit: 'avg', trend: 'down', trendValue: '-£18', threshold: 'excellent', description: 'Total cost / services; lower is better', icon: 'PoundSterling', sparklineData: [155,148,140,135,130,124], target: 120, targetStatus: 'approaching' },
    { title: 'Partner Utilization', value: '78.4', unit: '%', trend: 'up', trendValue: '+3.1%', threshold: 'good', description: 'Active utilization of partner capacity', icon: 'Users', sparklineData: [72,74,75.5,76.8,77.6,78.4], target: 85, targetStatus: 'on-track' },
    { title: 'Service Quality Score', value: '4.4', unit: '/5.0', trend: 'flat', trendValue: '±0.0', threshold: 'good', description: 'Composite quality across services', icon: 'Award', sparklineData: [4.3,4.3,4.4,4.4,4.4,4.4], target: 4.7, targetStatus: 'on-track' },
  ];
}

export function selectDiagnosticKPIs(filters) {
  return [
    { title: 'Top Breach Driver', value: 'Screening Delays', unit: '', trend: 'down', trendValue: '-0.6pp', threshold: 'warning', description: 'Most frequent root cause of SLA breaches this period', icon: 'AlertTriangle', targetStatus: 'at-risk' },
    { title: 'Variance Explained', value: '62', unit: '%', trend: 'up', trendValue: '+5pp', threshold: 'good', description: 'Share of KPI variance attributed to top 3 factors', icon: 'PieChart', target: 70, targetStatus: 'approaching' },
    { title: 'Issue Concentration Index', value: '0.37', unit: '', trend: 'down', trendValue: '-0.04', threshold: 'good', description: 'Herfindahl-like index on breach distribution (lower better)', icon: 'ScatterChart', targetStatus: 'on-track' },
    { title: 'Complaint Rate', value: '1.8', unit: '/1k req', trend: 'down', trendValue: '-0.3', threshold: 'excellent', description: 'Complaints per 1000 requests', icon: 'MessageSquareWarning', target: 1.5, targetStatus: 'approaching' },
  ];
}

export function selectPredictiveKPIs(filters) {
  return [
    { title: 'Projected SLA %', value: '95.4', unit: '%', trend: 'down', trendValue: '-0.6pp', threshold: 'warning', description: 'Point forecast next period (80% PI)', icon: 'LineChart', target: 98, targetStatus: 'at-risk' },
    { title: 'Projected Throughput', value: '2,910', unit: 'services', trend: 'up', trendValue: '+63', threshold: 'good', description: 'Expected completions next period', icon: 'TrendingUp', targetStatus: 'on-track' },
    { title: 'Expected Resolution Time', value: '4.4', unit: 'days', trend: 'up', trendValue: '+0.2d', threshold: 'warning', description: 'Forecast mean TAT next period', icon: 'Clock', target: 3.5, targetStatus: 'at-risk' },
    { title: 'Breach Risk', value: '7.8', unit: '%', trend: 'up', trendValue: '+1.1pp', threshold: 'warning', description: 'Probability of SLA breach next period', icon: 'ShieldAlert', targetStatus: 'at-risk' },
  ];
}

export function selectPrescriptiveKPIs(filters) {
  return [
    { title: 'Optimized SLA %', value: '97.1', unit: '%', trend: 'up', trendValue: '+1.7pp', threshold: 'good', description: 'Projected SLA after recommended actions', icon: 'Target', target: 98, targetStatus: 'approaching' },
    { title: 'Expected Impact', value: '+2.4', unit: 'pp/£', trend: 'up', trendValue: '+0.3', threshold: 'excellent', description: 'Efficiency of action set (percentage-point per £1k)', icon: 'Zap', targetStatus: 'on-track' },
    { title: 'Recommended Actions', value: '5', unit: 'items', trend: 'up', trendValue: '+2', threshold: 'good', description: 'Actions proposed by optimizer', icon: 'ListChecks', targetStatus: 'on-track' },
    { title: 'Time-to-Impact', value: '21', unit: 'days', trend: 'down', trendValue: '-3d', threshold: 'good', description: 'Estimated time to realize uplift', icon: 'Timer', targetStatus: 'on-track' },
  ];
}

export function selectCognitiveKPIs(filters) {
  return [
    { title: 'Actions Proposed / Executed', value: '12 / 7', unit: '', trend: 'up', trendValue: '+2 exec', threshold: 'good', description: 'AI-proposed vs executed with approval', icon: 'Bot', targetStatus: 'on-track' },
    { title: 'Win Rate', value: '68', unit: '%', trend: 'up', trendValue: '+4pp', threshold: 'good', description: 'Share of actions achieving expected impact', icon: 'Trophy', targetStatus: 'on-track' },
    { title: 'Time Saved', value: '124', unit: 'hrs', trend: 'up', trendValue: '+18h', threshold: 'excellent', description: 'Ops hours saved via automation', icon: 'Hourglass', targetStatus: 'on-track' },
    { title: 'Model/Data Confidence', value: '82', unit: '%', trend: 'up', trendValue: '+3pp', threshold: 'good', description: 'Composite of data health and model validation', icon: 'Sparkles', targetStatus: 'on-track' },
  ];
}

export function selectKPIsForLayers(selectedLayers, filters) {
  const top = PRIORITY.find(l => selectedLayers.includes(l)) || 'descriptive';
  switch (top) {
    case 'diagnostic': return selectDiagnosticKPIs(filters);
    case 'predictive': return selectPredictiveKPIs(filters);
    case 'prescriptive': return selectPrescriptiveKPIs(filters);
    case 'cognitive': return selectCognitiveKPIs(filters);
    default: return selectDescriptiveKPIs(filters);
  }
}

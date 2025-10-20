import { selectKPIsForLayers } from './selectors';

export function getLayerKPIsForStory(selectedLayers = ['descriptive']) {
  const filters = {
    timePeriod: 'week', serviceCategory: 'all', partnerType: 'all', region: 'all',
    breakdownBy: 'partner', compareTo: 'prev', attributionWindow: '30d',
    forecastHorizon: '1mo', confidencePct: '80', demandGrowthPct: '0', staffingPlanFTE: '0',
    objective: 'balanced', constraintType: 'none', budgetAmount: '', headcountAmount: '',
    maxTatDays: '', trainingHrs: '', reroutePct: '', extraShifts: '',
    autonomyMode: 'readonly', guardrailBudgetCap: '', restrictedPartners: ''
  };
  return selectKPIsForLayers(selectedLayers, filters);
}

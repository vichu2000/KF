import React, { useState, useEffect } from 'react';
import KPICard from './components/KPICard';
import ServiceFunnelChart from './components/ServiceFunnelChart';
import EfficiencyMatrixHeatmap from './components/EfficiencyMatrixHeatmap';
import ServiceVolumeChart from './components/ServiceVolumeChart';
import RealTimeAlerts from './components/RealTimeAlerts';
import AIInsights from './components/AIInsights';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import Input from '../../components/ui/Input';
import LayerBar from '../../components/ui/LayerBar';
import registry from './layers/registry';
import { resolveConfig, PRIORITY } from '../../lib/layers/merge';
import { selectKPIsForLayers } from './layers/selectors';

const ServiceDeliveryEfficiency = () => {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRealTimeActive, setIsRealTimeActive] = useState(true);
  const [timePeriod, setTimePeriod] = useState('week');
  const [serviceCategory, setServiceCategory] = useState('all');
  const [partnerType, setPartnerType] = useState('all');
  const [region, setRegion] = useState('all');
  const [efficiencyBenchmark, setEfficiencyBenchmark] = useState('standard');
  const [activeTab, setActiveTab] = useState('service-delivery');

  // Layer selection (multi-select)
  const [selectedLayers, setSelectedLayers] = useState(['descriptive']);

  // Diagnostic filters
  const [breakdownBy, setBreakdownBy] = useState('partner');
  const [compareTo, setCompareTo] = useState('prev');
  const [attributionWindow, setAttributionWindow] = useState('30d');

  // Predictive filters
  const [forecastHorizon, setForecastHorizon] = useState('1mo');
  const [confidencePct, setConfidencePct] = useState('80');
  const [demandGrowthPct, setDemandGrowthPct] = useState('0');
  const [staffingPlanFTE, setStaffingPlanFTE] = useState('0');

  // Prescriptive filters
  const [objective, setObjective] = useState('balanced');
  const [constraintType, setConstraintType] = useState('none');
  const [budgetAmount, setBudgetAmount] = useState('');
  const [headcountAmount, setHeadcountAmount] = useState('');
  const [maxTatDays, setMaxTatDays] = useState('');
  const [trainingHrs, setTrainingHrs] = useState('');
  const [reroutePct, setReroutePct] = useState('');
  const [extraShifts, setExtraShifts] = useState('');

  // Cognitive filters
  const [autonomyMode, setAutonomyMode] = useState('readonly');
  const [guardrailBudgetCap, setGuardrailBudgetCap] = useState('');
  const [restrictedPartners, setRestrictedPartners] = useState('');

  // Simulate real-time updates
  useEffect(() => {
    if (isRealTimeActive) {
      const interval = setInterval(() => {
        setLastUpdated(new Date());
      }, 30 * 1000);
      return () => clearInterval(interval);
    }
  }, [isRealTimeActive]);

  // Resolve config and notify embedded blocks when layers change
  useEffect(() => {
    try {
      const resolved = resolveConfig(registry.layers, selectedLayers);
      const evt = new CustomEvent('analyticsLayersChanged', { detail: { layers: selectedLayers, resolved } });
      window.dispatchEvent(evt);
    } catch (e) { }
  }, [selectedLayers]);

  // Emit normalized filters model (unspecified fields are undefined)
  useEffect(() => {
    const isOn = (l) => selectedLayers.includes(l);
    const model = {
      // LAYER: Descriptive
      timePeriod: isOn('descriptive') ? timePeriod : undefined,
      serviceCategory: isOn('descriptive') ? serviceCategory : undefined,
      partnerType: isOn('descriptive') ? partnerType : undefined,
      region: isOn('descriptive') ? region : undefined,
      // LAYER: Diagnostic
      breakdownBy: isOn('diagnostic') ? breakdownBy : undefined,
      compareTo: isOn('diagnostic') ? compareTo : undefined,
      // attributionWindow retained for internal use
      attributionWindow: isOn('diagnostic') ? attributionWindow : undefined,
      // LAYER: Predictive
      forecastHorizon: isOn('predictive') ? forecastHorizon : undefined,
      confidencePct: isOn('predictive') ? confidencePct : undefined,
      demandGrowthPct: isOn('predictive') ? demandGrowthPct : undefined,
      staffingPlanFTE: isOn('predictive') ? staffingPlanFTE : undefined,
      // LAYER: Prescriptive
      objective: isOn('prescriptive') ? objective : undefined,
      constraintType: isOn('prescriptive') ? constraintType : undefined,
      budgetAmount: isOn('prescriptive') && constraintType === 'budget' ? budgetAmount : undefined,
      headcountAmount: isOn('prescriptive') && constraintType === 'headcount' ? headcountAmount : undefined,
      maxTatDays: isOn('prescriptive') ? maxTatDays : undefined,
      trainingHrs: isOn('prescriptive') ? trainingHrs : undefined,
      reroutePct: isOn('prescriptive') ? reroutePct : undefined,
      extraShifts: isOn('prescriptive') ? extraShifts : undefined,
      // LAYER: Cognitive
      autonomyMode: isOn('cognitive') ? autonomyMode : undefined,
      guardrailBudgetCap: isOn('cognitive') ? guardrailBudgetCap : undefined,
      restrictedPartners: isOn('cognitive') ? restrictedPartners : undefined,
    };
    const evt = new CustomEvent('analyticsFiltersChanged', { detail: model });
    window.dispatchEvent(evt);
  }, [selectedLayers, timePeriod, serviceCategory, partnerType, region, breakdownBy, compareTo, attributionWindow, forecastHorizon, confidencePct, demandGrowthPct, staffingPlanFTE, objective, constraintType, budgetAmount, headcountAmount, maxTatDays, trainingHrs, reroutePct, extraShifts, autonomyMode, guardrailBudgetCap, restrictedPartners]);

  const volumeData = {
    monthly: [2200, 2350, 2500, 2650, 2750, 2847],
    categories: ['Financial', 'Advisory', 'Training', 'Market Access']
  };

  const funnelData = {
    stages: ['Inquiry', 'Assessment', 'Approved', 'Delivered'],
    values: [1000, 750, 600, 500]
  };

  const matrixData = {
    partners: ['Partner A', 'Partner B', 'Partner C'],
    metrics: ['Quality', 'Speed', 'Cost']
  };

  const partnerData = [
    { name: 'Barclays Business Banking', score: 94.2, services: 156 },
    { name: 'TechStars London', score: 92.8, services: 89 }
  ];

  const networkHealthData = {
    activePartners: 247,
    categories: ['Financial', 'Capability']
  };

  const partnerInsightsData = {
    trends: ['positive', 'stable'],
    opportunities: 5
  };

  // Layer-aware KPI selection
  const getNormalizedFilters = () => {
    const isOn = (l) => selectedLayers.includes(l);
    return {
      timePeriod: isOn('descriptive') ? timePeriod : undefined,
      serviceCategory: isOn('descriptive') ? serviceCategory : undefined,
      partnerType: isOn('descriptive') ? partnerType : undefined,
      region: isOn('descriptive') ? region : undefined,
      breakdownBy: isOn('diagnostic') ? breakdownBy : undefined,
      compareTo: isOn('diagnostic') ? compareTo : undefined,
      attributionWindow: isOn('diagnostic') ? attributionWindow : undefined,
      forecastHorizon: isOn('predictive') ? forecastHorizon : undefined,
      confidencePct: isOn('predictive') ? confidencePct : undefined,
      demandGrowthPct: isOn('predictive') ? demandGrowthPct : undefined,
      staffingPlanFTE: isOn('predictive') ? staffingPlanFTE : undefined,
      objective: isOn('prescriptive') ? objective : undefined,
      constraintType: isOn('prescriptive') ? constraintType : undefined,
      budgetAmount: isOn('prescriptive') ? budgetAmount : undefined,
      headcountAmount: isOn('prescriptive') ? headcountAmount : undefined,
      maxTatDays: isOn('prescriptive') ? maxTatDays : undefined,
      trainingHrs: isOn('prescriptive') ? trainingHrs : undefined,
      reroutePct: isOn('prescriptive') ? reroutePct : undefined,
      extraShifts: isOn('prescriptive') ? extraShifts : undefined,
      autonomyMode: isOn('cognitive') ? autonomyMode : undefined,
      guardrailBudgetCap: isOn('cognitive') ? guardrailBudgetCap : undefined,
      restrictedPartners: isOn('cognitive') ? restrictedPartners : undefined,
    };
  };

  // Compute KPIs for current layer set (uses top priority layer)
  import { selectKPIsForLayers } from './layers/selectors';
  const currentKPIs = selectKPIsForLayers(selectedLayers, getNormalizedFilters());

  const kpiSections = [
    {
      title: 'Service Performance Metrics',
      description: 'Layer-aware KPIs driven by selected analytics layer(s)',
      kpis: currentKPIs
    }
  ];

  const timePeriodOptions = [
    { value: 'day', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  const regionOptions = [
    { value: 'all', label: 'All Regions' },
    { value: 'abu-dhabi', label: 'Abu Dhabi' },
    { value: 'dubai', label: 'Dubai' },
    { value: 'northern', label: 'Northern Emirates' }
  ];

  const serviceCategoryOptions = [
    { value: 'all', label: 'All Services' },
    { value: 'financial', label: 'Financial Services' },
    { value: 'non-financial', label: 'Non-Financial Services' },
    { value: 'financing-loans', label: 'Financing & Loans' },
    { value: 'credit-enablement', label: 'Credit Enablement' },
    { value: 'equity-investment', label: 'Equity/Investment' },
    { value: 'grants-subsidies', label: 'Targeted Grants/Subsidies' },
    { value: 'advisory-mentorship', label: 'Advisory & Mentorship' },
    { value: 'training-capacity', label: 'Training & Capacity' },
    { value: 'market-access', label: 'Market Access' },
    { value: 'incubation-acceleration', label: 'Incubation/Acceleration' },
    { value: 'specialist-clinics', label: 'Specialist Clinics' }
  ];

  const partnerTypeOptions = [
    { value: 'all', label: 'All Partners' },
    { value: 'financial', label: 'Financial Partners' },
    { value: 'capability', label: 'Capability Partners' },
    { value: 'banks', label: 'Banks' },
    { value: 'mfis', label: 'MFIs' },
    { value: 'accelerators', label: 'Accelerators' },
    { value: 'universities', label: 'Universities' },
    { value: 'vendors', label: 'Vendors' },
    { value: 'chambers', label: 'Chambers' },
    { value: 'government', label: 'Government Entities' }
  ];

  const benchmarkOptions = [
    { value: 'standard', label: 'KF Standard Benchmarks' },
    { value: 'industry', label: 'Industry Average' },
    { value: 'best-practice', label: 'Best Practice Partners' },
    { value: 'historical', label: 'Historical Performance' }
  ];

  // New layer-based filter options
  const breakdownByOptions = [
    { value: 'partner', label: 'Partner' },
    { value: 'service', label: 'Category' },
    { value: 'region', label: 'Region' }
  ];
  const compareToOptions = [
    { value: 'prev', label: 'Previous Period' },
    { value: 'benchmark', label: 'Benchmark' }
  ];
  const attributionWindowOptions = [
    { value: '7d', label: '7 days' },
    { value: '30d', label: '30 days' },
    { value: '90d', label: '90 days' }
  ];
  const forecastHorizonOptions = [
    { value: '1mo', label: '1 month' },
    { value: '3mo', label: '3 months' },
    { value: '6mo', label: '6 months' }
  ];
  const objectiveOptions = [
    { value: 'sla', label: 'SLA' },
    { value: 'cost', label: 'Cost' },
    { value: 'balanced', label: 'Balanced' }
  ];
  const constraintTypeOptions = [
    { value: 'none', label: 'No Constraints' },
    { value: 'budget', label: 'Budget' },
    { value: 'headcount', label: 'Headcount' }
  ];
  const autonomyModeOptions = [
    { value: 'readonly', label: 'Read-only' },
    { value: 'suggest', label: 'Suggest' },
    { value: 'execute', label: 'Execute w/ approval' }
  ];

  const getFilterDisplayLabel = (value, options) => {
    const option = options?.find(opt => opt?.value === value);
    return option?.label || value;
  };

  const clearFilter = (filterType) => {
    switch (filterType) {
      case 'timePeriod': setTimePeriod('week'); break;
      case 'serviceCategory': setServiceCategory('all'); break;
      case 'partnerType': setPartnerType('all'); break;
      case 'region': setRegion('all'); break;
      case 'breakdownBy': setBreakdownBy('partner'); break;
      case 'compareTo': setCompareTo('prev'); break;
      case 'attributionWindow': setAttributionWindow('30d'); break;
      case 'forecastHorizon': setForecastHorizon('1mo'); break;
      case 'confidencePct': setConfidencePct('80'); break;
      case 'demandGrowthPct': setDemandGrowthPct('0'); break;
      case 'staffingPlanFTE': setStaffingPlanFTE('0'); break;
      case 'objective': setObjective('balanced'); break;
      case 'constraintBudget': setConstraintType('none'); setBudgetAmount(''); break;
      case 'constraintHeadcount': setConstraintType('none'); setHeadcountAmount(''); break;
      case 'maxTatDays': setMaxTatDays(''); break;
      case 'trainingHrs': setTrainingHrs(''); break;
      case 'reroutePct': setReroutePct(''); break;
      case 'extraShifts': setExtraShifts(''); break;
      case 'autonomyMode': setAutonomyMode('readonly'); break;
      case 'guardrailBudgetCap': setGuardrailBudgetCap(''); break;
      case 'restrictedPartners': setRestrictedPartners(''); break;
      default: break;
    }
  };

  const clearAllFilters = () => {
    setTimePeriod('week');
    setServiceCategory('all');
    setPartnerType('all');
    setRegion('all');
    setBreakdownBy('partner');
    setCompareTo('prev');
    setAttributionWindow('30d');
    setForecastHorizon('1mo');
    setConfidencePct('80');
    setDemandGrowthPct('0');
    setStaffingPlanFTE('0');
    setObjective('balanced');
    setConstraintType('none');
    setBudgetAmount('');
    setHeadcountAmount('');
    setMaxTatDays('');
    setTrainingHrs('');
    setReroutePct('');
    setExtraShifts('');
    setAutonomyMode('readonly');
    setGuardrailBudgetCap('');
    setRestrictedPartners('');
  };

  const isLayerActive = (id) => selectedLayers?.includes(id);

  const getActiveFilterTags = () => {
    const tags = [];
    if (timePeriod !== 'week') {
      tags.push({ type: 'timePeriod', label: getFilterDisplayLabel(timePeriod, timePeriodOptions), value: timePeriod });
    }
    if (serviceCategory !== 'all') {
      tags.push({ type: 'serviceCategory', label: getFilterDisplayLabel(serviceCategory, serviceCategoryOptions), value: serviceCategory });
    }
    if (partnerType !== 'all') {
      tags.push({ type: 'partnerType', label: getFilterDisplayLabel(partnerType, partnerTypeOptions), value: partnerType });
    }
    if (isLayerActive('descriptive')) {
      if (region !== 'all') tags.push({ type: 'region', label: getFilterDisplayLabel(region, regionOptions) });
    }
    if (isLayerActive('diagnostic')) {
      if (breakdownBy !== 'partner') tags.push({ type: 'breakdownBy', label: `Breakdown: ${getFilterDisplayLabel(breakdownBy, breakdownByOptions)}` });
      if (compareTo !== 'prev') tags.push({ type: 'compareTo', label: `Compare: ${getFilterDisplayLabel(compareTo, compareToOptions)}` });
    }
    if (isLayerActive('predictive')) {
      if (forecastHorizon !== '1mo') tags.push({ type: 'forecastHorizon', label: `Horizon: ${getFilterDisplayLabel(forecastHorizon, forecastHorizonOptions)}` });
      if (confidencePct !== '80') tags.push({ type: 'confidencePct', label: `Conf: ${confidencePct}%` });
      if (demandGrowthPct !== '0') tags.push({ type: 'demandGrowthPct', label: `Demand: ${demandGrowthPct}%` });
      if (staffingPlanFTE !== '0') tags.push({ type: 'staffingPlanFTE', label: `FTE: ${staffingPlanFTE}` });
    }
    if (isLayerActive('prescriptive')) {
      if (objective !== 'balanced') tags.push({ type: 'objective', label: `Objective: ${getFilterDisplayLabel(objective, objectiveOptions)}` });
      if (constraintType === 'budget' && budgetAmount) tags.push({ type: 'constraintBudget', label: `Budget: ${budgetAmount}` });
      if (constraintType === 'headcount' && headcountAmount) tags.push({ type: 'constraintHeadcount', label: `Headcount: ${headcountAmount}` });
      if (maxTatDays) tags.push({ type: 'maxTatDays', label: `Max TAT: ${maxTatDays}d` });
      if (trainingHrs) tags.push({ type: 'trainingHrs', label: `Training: ${trainingHrs}h` });
      if (reroutePct) tags.push({ type: 'reroutePct', label: `Reroute: ${reroutePct}%` });
      if (extraShifts) tags.push({ type: 'extraShifts', label: `Shifts: ${extraShifts}` });
    }
    if (isLayerActive('cognitive')) {
      if (autonomyMode !== 'readonly') tags.push({ type: 'autonomyMode', label: `AI: ${getFilterDisplayLabel(autonomyMode, autonomyModeOptions)}` });
      if (guardrailBudgetCap) tags.push({ type: 'guardrailBudgetCap', label: `Cap: ${guardrailBudgetCap}` });
      if (restrictedPartners) tags.push({ type: 'restrictedPartners', label: `Restrict: ${restrictedPartners}` });
    }
    return tags;
  };

  const activeFilterTags = getActiveFilterTags();

  const formatLastUpdated = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date?.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const tabs = [
    { id: 'service-delivery', label: 'Service Delivery & Efficiency' },
    { id: 'dashboard-2', label: 'Dashboard 2' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex-1 px-6 py-4 text-sm font-medium text-center border-b-2 transition-colors duration-200 ${
                  activeTab === tab?.id
                    ? 'text-blue-600 border-blue-500 bg-blue-50'
                    : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                {tab?.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeTab === 'service-delivery' ? (
        <main className="pb-12 px-8 pt-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h1 className="text-4xl font-light text-foreground tracking-tight">Service Delivery & Efficiency</h1>
                  </div>
                  <p className="text-base text-muted-foreground max-w-4xl">
                    Monitor how partners deliver financial and non-financial services to SMEs, focusing on throughput, 
                    timeliness (SLA), quality, and risk across all partner categories and service agreements.
                  </p>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <button
                    onClick={() => setIsRealTimeActive(!isRealTimeActive)}
                    className={`flex items-center gap-3 px-4 py-3 border rounded-xl transition-all duration-200 hover:shadow-md ${
                      isRealTimeActive ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' : 'bg-card border-border hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${isRealTimeActive ? 'bg-blue-500 animate-pulse' : 'bg-gray-400'}`} />
                      <div className="flex flex-col">
                        <span className={`text-xs font-medium ${isRealTimeActive ? 'text-blue-900' : 'text-card-foreground'}`}>
                          {isRealTimeActive ? 'Partner Network Live' : 'Monitoring Paused'}
                        </span>
                        <span className="text-xs text-muted-foreground">Updated {formatLastUpdated(lastUpdated)}</span>
                      </div>
                    </div>
                    <div className="ml-2 flex items-center">
                      <Icon name={isRealTimeActive ? 'Pause' : 'Play'} size={14} className={`${isRealTimeActive ? 'text-blue-700' : 'text-gray-600'} hover:scale-110 transition-transform`} />
                    </div>
                  </button>

                  <Button variant="default" size="sm" iconName="RefreshCw" iconPosition="left">Refresh</Button>
                </div>
              </div>

              {/* Layer selection bar */}
              <div className="mt-6">
                <LayerBar selected={selectedLayers} onChange={setSelectedLayers} />
              </div>

              <div className="mt-6 p-6 bg-card border border-border rounded-xl space-y-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                  {/* LAYER: Descriptive */}
                  {(isLayerActive('descriptive')) ? (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Calendar" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Time Period:</span>
                        <Select value={timePeriod} onChange={setTimePeriod} options={timePeriodOptions} className="min-w-32" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Filter" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Service Category:</span>
                        <Select value={serviceCategory} onChange={setServiceCategory} options={serviceCategoryOptions} className="min-w-48" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Users" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Partner Type:</span>
                        <Select value={partnerType} onChange={setPartnerType} options={partnerTypeOptions} className="min-w-40" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Map" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Region:</span>
                        <Select value={region} onChange={setRegion} options={regionOptions} className="min-w-36" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Time Period:</span><Select className="min-w-32" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Service Category:</span><Select className="min-w-48" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Partner Type:</span><Select className="min-w-40" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Region:</span><Select className="min-w-36" /></div>
                    </>
                  )}

                  {/* LAYER: Diagnostic */}
                  {(isLayerActive('diagnostic')) ? (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="PieChart" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Breakdown by:</span>
                        <Select value={breakdownBy} onChange={setBreakdownBy} options={breakdownByOptions} className="min-w-40" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="GitCompare" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Compare to:</span>
                        <Select value={compareTo} onChange={setCompareTo} options={compareToOptions} className="min-w-40" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Breakdown by:</span><Select className="min-w-40" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Compare to:</span><Select className="min-w-40" /></div>
                    </>
                  )}

                  {/* LAYER: Predictive */}
                  {(isLayerActive('predictive')) ? (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="CalendarClock" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Forecast horizon:</span>
                        <Select value={forecastHorizon} onChange={setForecastHorizon} options={forecastHorizonOptions} className="min-w-36" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Percent" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Confidence %:</span>
                        <Input type="number" value={confidencePct} onChange={(e)=>setConfidencePct(e.target.value)} placeholder="e.g., 80" className="min-w-28" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="TrendingUp" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Demand growth %:</span>
                        <Input type="number" value={demandGrowthPct} onChange={(e)=>setDemandGrowthPct(e.target.value)} placeholder="e.g., 10" className="min-w-28" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="UserPlus" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Staffing plan (FTE):</span>
                        <Input type="number" value={staffingPlanFTE} onChange={(e)=>setStaffingPlanFTE(e.target.value)} placeholder="e.g., 4" className="min-w-28" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Forecast horizon:</span><Select className="min-w-36" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Confidence %:</span><Input className="min-w-28" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Demand growth %:</span><Input className="min-w-28" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Staffing plan (FTE):</span><Input className="min-w-28" /></div>
                    </>
                  )}

                  {/* LAYER: Prescriptive */}
                  {(isLayerActive('prescriptive')) ? (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Target" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Objective:</span>
                        <Select value={objective} onChange={setObjective} options={objectiveOptions} className="min-w-40" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Sliders" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Constraints:</span>
                        <Select value={constraintType} onChange={setConstraintType} options={constraintTypeOptions} className="min-w-40" />
                      </div>
                      {constraintType === 'budget' && (
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <Icon name="Banknote" size={16} className="text-muted-foreground flex-shrink-0" />
                          <Input type="number" value={budgetAmount} onChange={(e)=>setBudgetAmount(e.target.value)} placeholder="Budget cap" className="min-w-32" />
                        </div>
                      )}
                      {constraintType === 'headcount' && (
                        <div className="flex items-center gap-2 whitespace-nowrap">
                          <Icon name="Users" size={16} className="text-muted-foreground flex-shrink-0" />
                          <Input type="number" value={headcountAmount} onChange={(e)=>setHeadcountAmount(e.target.value)} placeholder="Headcount cap" className="min-w-32" />
                        </div>
                      )}
                      {constraintType === 'none' && (
                        <div className="flex items-center gap-2 whitespace-nowrap invisible"><Input className="min-w-32" /></div>
                      )}
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Timer" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Max TAT (days):</span>
                        <Input type="number" value={maxTatDays} onChange={(e)=>setMaxTatDays(e.target.value)} placeholder="e.g., 7" className="min-w-24" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="BookOpen" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Training hrs:</span>
                        <Input type="number" value={trainingHrs} onChange={(e)=>setTrainingHrs(e.target.value)} placeholder="e.g., 20" className="min-w-24" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Shuffle" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Reroute %:</span>
                        <Input type="number" value={reroutePct} onChange={(e)=>setReroutePct(e.target.value)} placeholder="e.g., 15" className="min-w-24" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Moon" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Extra shifts:</span>
                        <Input type="number" value={extraShifts} onChange={(e)=>setExtraShifts(e.target.value)} placeholder="e.g., 2" className="min-w-24" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Objective:</span><Select className="min-w-40" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Constraints:</span><Select className="min-w-40" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><Input className="min-w-32" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Max TAT:</span><Input className="min-w-24" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Training hrs:</span><Input className="min-w-24" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Reroute %:</span><Input className="min-w-24" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Extra shifts:</span><Input className="min-w-24" /></div>
                    </>
                  )}

                  {/* LAYER: Cognitive */}
                  {(isLayerActive('cognitive')) ? (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Bot" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Autonomy mode:</span>
                        <Select value={autonomyMode} onChange={setAutonomyMode} options={autonomyModeOptions} className="min-w-40" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Shield" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Budget cap:</span>
                        <Input type="number" value={guardrailBudgetCap} onChange={(e)=>setGuardrailBudgetCap(e.target.value)} placeholder="e.g., 250000" className="min-w-32" />
                      </div>
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <Icon name="Ban" size={16} className="text-muted-foreground flex-shrink-0" />
                        <span className="text-sm font-medium text-card-foreground">Restricted partners:</span>
                        <Input type="text" value={restrictedPartners} onChange={(e)=>setRestrictedPartners(e.target.value)} placeholder="PartnerA, PartnerB" className="min-w-48" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Autonomy mode:</span><Select className="min-w-40" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Budget cap:</span><Input className="min-w-32" /></div>
                      <div className="flex items-center gap-2 whitespace-nowrap invisible"><span className="text-sm">Restricted partners:</span><Input className="min-w-48" /></div>
                    </>
                  )}
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                      {activeFilterTags?.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-2 overflow-x-auto scrollbar-hide">
                          {activeFilterTags?.map((tag, index) => (
                            <div key={index} className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full text-sm text-blue-800 whitespace-nowrap">
                              <span className="font-medium">{tag?.label}</span>
                              <button onClick={() => clearFilter(tag?.type)} className="flex items-center justify-center w-4 h-4 text-blue-600 hover:text-blue-800 hover:bg-blue-200 rounded-full transition-colors" aria-label={`Clear ${tag?.label} filter`}>
                                <Icon name="X" size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Icon name="Filter" size={14} />
                          <span>No filters applied - showing all data</span>
                        </div>
                      )}
                    </div>

                    {activeFilterTags?.length > 0 && (
                      <Button variant="outline" size="sm" onClick={clearAllFilters} className="text-muted-foreground hover:text-foreground whitespace-nowrap flex-shrink-0">
                        Clear Filters
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-12 space-y-10">
              {kpiSections?.map((section, sectionIndex) => (
                <div key={sectionIndex} className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-1 h-8 rounded-full ${sectionIndex === 0 ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
                      <div>
                        <h2 className="text-2xl font-light text-foreground">{section?.title}</h2>
                        <p className="text-sm text-muted-foreground">{section?.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                    {section?.kpis?.map((kpi, index) => (
                      <div key={`${sectionIndex}-${index}`} title={kpi?.description || ''}>
                        <KPICard
                          title={kpi?.title}
                          value={kpi?.value}
                          unit={kpi?.unit}
                          trend={kpi?.trend}
                          trendValue={kpi?.trendValue}
                          threshold={kpi?.threshold}
                          description={kpi?.description}
                          icon={kpi?.icon}
                          sparklineData={kpi?.sparklineData}
                          target={kpi?.target}
                          targetStatus={kpi?.targetStatus}
                        />
                      </div>
                    ))}
                  </div>

                  <AIInsights sectionTitle={section?.title} sectionData={section?.kpis} sectionType="performance" />
                </div>
              ))}
            </div>

            <div className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 rounded-full bg-purple-500"></div>
                  <div>
                    <h2 className="text-2xl font-light text-foreground">Service Volume & Performance Analytics</h2>
                    <p className="text-sm text-muted-foreground">Real-time monitoring of service volumes, trends, and critical performance alerts</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                  <ServiceVolumeChart timePeriod={timePeriod} serviceCategory={serviceCategory} partnerType={partnerType} />
                </div>
                <div className="xl:col-span-1">
                  <RealTimeAlerts />
                </div>
              </div>

              <AIInsights sectionTitle="Service Volume & Performance Analytics" sectionData={volumeData} sectionType="analytics" />
            </div>

            <div className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 rounded-full bg-orange-500"></div>
                  <div>
                    <h2 className="text-2xl font-light text-foreground">Service Flow & Efficiency Analysis</h2>
                    <p className="text-sm text-muted-foreground">Detailed breakdown of service delivery pipeline and partner efficiency benchmarking</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <ServiceFunnelChart serviceCategory={serviceCategory} partnerType={partnerType} />
                </div>
                <div>
                  <EfficiencyMatrixHeatmap benchmarkType={efficiencyBenchmark} partnerType={partnerType} />
                </div>
              </div>

              <AIInsights sectionTitle="Service Flow & Efficiency Analysis" sectionData={{ funnel: funnelData, efficiency: matrixData }} sectionType="efficiency" />
            </div>

            <div className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 rounded-full bg-teal-500"></div>
                  <div>
                    <h2 className="text-2xl font-light text-foreground">Partner Performance Overview</h2>
                    <p className="text-sm text-muted-foreground">Strategic partner ecosystem health and performance insights</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <Icon name="Award" size={20} className="text-teal-600" />
                      <h3 className="text-lg font-medium text-foreground">Top Performing Partners</h3>
                    </div>
                    <span className="text-sm text-muted-foreground">This Month</span>
                  </div>

                  <div className="space-y-4">
                    {[
                      { name: 'Barclays Business Banking', category: 'Financial', score: 94.2, trend: '+2.1%', services: 156 },
                      { name: 'TechStars London', category: 'Capability', score: 92.8, trend: '+4.3%', services: 89 },
                      { name: 'HSBC SME Solutions', category: 'Financial', score: 91.5, trend: '+1.8%', services: 203 },
                      { name: 'Imperial College Business', category: 'Capability', score: 90.3, trend: '+3.5%', services: 67 },
                      { name: 'Santander Enterprise', category: 'Financial', score: 89.7, trend: '+0.9%', services: 124 }
                    ]?.map((partner, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-sm font-medium text-foreground">{partner?.name}</span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              partner?.category === 'Financial' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                            }`}>
                              {partner?.category}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{partner?.services} services delivered</span>
                            <span className="text-green-600">{partner?.trend}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-foreground">{partner?.score}%</div>
                          <div className="text-xs text-muted-foreground">Performance Score</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <Icon name="Shield" size={20} className="text-teal-600" />
                      <h3 className="text-lg font-medium text-foreground">Partner Network Health</h3>
                    </div>
                    <span className="text-sm text-muted-foreground">Live Status</span>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <div>
                          <div className="text-sm font-medium text-green-900">Active Partners</div>
                          <div className="text-xs text-green-700">Currently delivering services</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-green-900">247</div>
                        <div className="text-xs text-green-600">+12 this month</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {[
                        { type: 'Financial Partners', count: 89, percentage: 36, color: 'emerald' },
                        { type: 'Capability Partners', count: 158, percentage: 64, color: 'blue' }
                      ]?.map((category, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-foreground">{category?.type}</span>
                            <span className="text-muted-foreground">{category?.count} partners</span>
                          </div>
                          <div className="w-full bg-background rounded-full h-2">
                            <div className={`h-2 rounded-full bg-${category?.color}-500`} style={{ width: `${category?.percentage}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-border">
                      <h4 className="text-sm font-medium text-foreground mb-3">Recent Activities</h4>
                      <div className="space-y-2">
                        {[
                          { action: 'New partner onboarded', partner: 'Metro Bank SME', time: '2h ago', type: 'success' },
                          { action: 'SLA compliance issue', partner: 'Quick Capital Ltd', time: '4h ago', type: 'warning' },
                          { action: 'Partnership renewed', partner: 'Cambridge Innovation', time: '1d ago', type: 'success' }
                        ]?.map((activity, index) => (
                          <div key={index} className="flex items-center gap-3 text-xs">
                            <div className={`w-2 h-2 rounded-full ${activity?.type === 'success' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                            <span className="text-foreground flex-1">{activity?.action}</span>
                            <span className="text-muted-foreground">{activity?.partner}</span>
                            <span className="text-muted-foreground">{activity?.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <AIInsights sectionTitle="Partner Performance Overview" sectionData={{ partners: partnerData, networkHealth: networkHealthData, insights: partnerInsightsData }} sectionType="partner_performance" />
            </div>

            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pt-8 border-t border-border min-w-fit">
                <div className="overflow-x-auto scrollbar-hide">
                  <div className="flex items-center gap-6 text-sm text-muted-foreground min-w-fit">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Icon name="Activity" size={16} className="flex-shrink-0" />
                      <span>247 active partners monitored</span>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Icon name="Users" size={16} className="flex-shrink-0" />
                      <span>Internal ops managers & partner managers online</span>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Icon name="AlertTriangle" size={16} className="flex-shrink-0" />
                      <span>5 optimization opportunities identified</span>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Icon name="TrendingUp" size={16} className="flex-shrink-0" />
                      <span>Partner ecosystem performance trending upward</span>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto scrollbar-hide">
                  <div className="flex items-center gap-3 min-w-fit">
                    <Button variant="outline" size="sm" iconName="Download" iconPosition="left" className="whitespace-nowrap">Export Partner Report</Button>
                    <Button variant="outline" size="sm" iconName="Share2" iconPosition="left" className="whitespace-nowrap">Share with Leadership</Button>
                    <Button variant="outline" size="sm" iconName="Settings" iconPosition="left" className="whitespace-nowrap">Configure Alerts</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      ) : (
        <main className="pb-12 px-8 pt-8">
          <div className="max-w-7xl mx-auto">
            <Icon name="BarChart3" size={64} className="text-gray-400 mx-auto mb-6" />
            <h2 className="text-2xl font-light text-foreground mb-4">Dashboard 2</h2>
            <p className="text-muted-foreground">Content for Dashboard 2 will be implemented here.</p>
          </div>
        </main>
      )}
    </div>
  );
};

export default ServiceDeliveryEfficiency;

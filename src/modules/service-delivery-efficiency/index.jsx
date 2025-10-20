import React, { useState, useEffect } from 'react';
import KPICard from './components/KPICard';
import LayerBar from '../../components/ui/LayerBar';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import LayerAlerts from './components/LayerAlerts';
import LayerSection from './components/LayerSection';

// Layer visualization components
import DescriptiveMetricsTimeline from './components/DescriptiveMetricsTimeline';
import ServiceFunnelChart from './components/ServiceFunnelChart';
import EfficiencyMatrixHeatmap from './components/EfficiencyMatrixHeatmap';
import ServiceVolumeChart from './components/ServiceVolumeChart';
import RealTimeAlerts from './components/RealTimeAlerts';

import DiagnosticWaterfallChart from './components/DiagnosticWaterfallChart';
import CorrelationHeatmap from './components/CorrelationHeatmap';

import PredictiveForecastChart from './components/PredictiveForecastChart';
import RiskHeatmap from './components/RiskHeatmap';

import PrescriptiveScenarioSimulator from './components/PrescriptiveScenarioSimulator';
import ScenarioComparison from './components/ScenarioComparison';

import CognitiveAITimeline from './components/CognitiveAITimeline';

// Data
import { layerKPIs } from './data/layerKPIs';

// Layer ordering (priority)
const LAYER_ORDER = ['descriptive', 'diagnostic', 'predictive', 'prescriptive', 'cognitive'];

const LAYER_CONFIG = {
  descriptive: {
    title: 'Descriptive Analytics',
    subtitle: 'What Happened',
    description: 'Understand current performance metrics and service delivery status',
    icon: 'BarChart3',
    headerColor: 'bg-blue-500',
    iconColor: 'text-blue-600'
  },
  diagnostic: {
    title: 'Diagnostic Analytics',
    subtitle: 'Why It Happened',
    description: 'Identify root causes and variance drivers',
    icon: 'Lightbulb',
    headerColor: 'bg-amber-500',
    iconColor: 'text-amber-600'
  },
  predictive: {
    title: 'Predictive Analytics',
    subtitle: 'What Will Happen',
    description: 'Forecast future performance and risks',
    icon: 'Eye',
    headerColor: 'bg-purple-500',
    iconColor: 'text-purple-600'
  },
  prescriptive: {
    title: 'Prescriptive Analytics',
    subtitle: 'What Should We Do',
    description: 'Receive recommendations and optimization scenarios',
    icon: 'Target',
    headerColor: 'bg-emerald-500',
    iconColor: 'text-emerald-600'
  },
  cognitive: {
    title: 'Cognitive Layer',
    subtitle: 'AI Agent in Action',
    description: 'AI-powered decisions, learning, and autonomous actions',
    icon: 'Cpu',
    headerColor: 'bg-pink-500',
    iconColor: 'text-pink-600'
  }
};

const ServiceDeliveryEfficiency = () => {
  const [selectedLayers, setSelectedLayers] = useState(['descriptive']);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRealTimeActive, setIsRealTimeActive] = useState(true);

  // Simulate real-time updates
  useEffect(() => {
    if (isRealTimeActive) {
      const interval = setInterval(() => {
        setLastUpdated(new Date());
      }, 30 * 1000);
      return () => clearInterval(interval);
    }
  }, [isRealTimeActive]);

  // Emit layer change event
  useEffect(() => {
    const evt = new CustomEvent('analyticsLayersChanged', { detail: { layers: selectedLayers } });
    window.dispatchEvent(evt);
  }, [selectedLayers]);

  const formatLastUpdated = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return date?.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  // Sort selected layers by LAYER_ORDER
  const orderedLayers = selectedLayers.sort((a, b) => LAYER_ORDER.indexOf(a) - LAYER_ORDER.indexOf(b));

  const renderKPICards = (layer) => {
    const kpis = layerKPIs[layer] || [];
    return kpis.map((kpi) => (
      <KPICard
        key={kpi.id}
        title={kpi.title}
        value={kpi.value}
        unit={kpi.unit}
        icon={kpi.icon}
        trend={kpi.trend}
        trendValue={kpi.trendValue}
        threshold={kpi.threshold}
        target={kpi.target}
        targetStatus={kpi.targetStatus}
        description={kpi.description}
        sparklineData={kpi.sparklineData}
      />
    ));
  };

  const renderDescriptiveLayer = () => {
    const config = LAYER_CONFIG.descriptive;
    return (
      <LayerSection
        key="descriptive"
        layer="descriptive"
        title={config.title}
        description={config.description}
        icon={config.icon}
        headerColor={config.headerColor}
        kpiCards={renderKPICards('descriptive')}
        mainVisual={<DescriptiveMetricsTimeline />}
        alerts={<LayerAlerts layer="descriptive" />}
        supportingVisuals={[
          <div key="funnel" className="w-full"><ServiceFunnelChart /></div>,
          <div key="heatmap" className="w-full"><EfficiencyMatrixHeatmap /></div>
        ]}
      />
    );
  };

  const renderDiagnosticLayer = () => {
    const config = LAYER_CONFIG.diagnostic;
    return (
      <LayerSection
        key="diagnostic"
        layer="diagnostic"
        title={config.title}
        description={config.description}
        icon={config.icon}
        headerColor={config.headerColor}
        kpiCards={renderKPICards('diagnostic')}
        mainVisual={<DiagnosticWaterfallChart />}
        alerts={<LayerAlerts layer="diagnostic" />}
        supportingVisuals={[
          <div key="correlation" className="w-full"><CorrelationHeatmap /></div>
        ]}
      />
    );
  };

  const renderPredictiveLayer = () => {
    const config = LAYER_CONFIG.predictive;
    return (
      <LayerSection
        key="predictive"
        layer="predictive"
        title={config.title}
        description={config.description}
        icon={config.icon}
        headerColor={config.headerColor}
        kpiCards={renderKPICards('predictive')}
        mainVisual={<PredictiveForecastChart />}
        alerts={<LayerAlerts layer="predictive" />}
        supportingVisuals={[
          <div key="risk" className="w-full"><RiskHeatmap /></div>
        ]}
      />
    );
  };

  const renderPrescriptiveLayer = () => {
    const config = LAYER_CONFIG.prescriptive;
    return (
      <LayerSection
        key="prescriptive"
        layer="prescriptive"
        title={config.title}
        description={config.description}
        icon={config.icon}
        headerColor={config.headerColor}
        kpiCards={renderKPICards('prescriptive')}
        mainVisual={<PrescriptiveScenarioSimulator />}
        alerts={<LayerAlerts layer="prescriptive" />}
        supportingVisuals={[
          <div key="scenario" className="w-full"><ScenarioComparison /></div>
        ]}
      />
    );
  };

  const renderCognitiveLayer = () => {
    const config = LAYER_CONFIG.cognitive;
    return (
      <LayerSection
        key="cognitive"
        layer="cognitive"
        title={config.title}
        description={config.description}
        icon={config.icon}
        headerColor={config.headerColor}
        kpiCards={renderKPICards('cognitive')}
        mainVisual={<CognitiveAITimeline />}
        alerts={<LayerAlerts layer="cognitive" />}
        supportingVisuals={[]}
      />
    );
  };

  const layerRenderers = {
    descriptive: renderDescriptiveLayer,
    diagnostic: renderDiagnosticLayer,
    predictive: renderPredictiveLayer,
    prescriptive: renderPrescriptiveLayer,
    cognitive: renderCognitiveLayer
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="w-full bg-white border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-light text-foreground tracking-tight">Service Delivery & Efficiency</h1>
              <p className="text-base text-muted-foreground max-w-4xl">
                Multi-layer analytics platform for service delivery optimization across financial and non-financial services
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
                      {isRealTimeActive ? 'Real-time Live' : 'Monitoring Paused'}
                    </span>
                    <span className="text-xs text-muted-foreground">Updated {formatLastUpdated(lastUpdated)}</span>
                  </div>
                </div>
                <Icon name={isRealTimeActive ? 'Pause' : 'Play'} size={14} className={`${isRealTimeActive ? 'text-blue-700' : 'text-gray-600'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="pb-12 px-8 pt-8">
        <div className="max-w-7xl mx-auto">
          {/* Layer Bar */}
          <div className="mb-8 p-6 bg-card border border-border rounded-xl">
            <div className="mb-2">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase">Select Analytics Layers</h3>
            </div>
            <LayerBar selected={selectedLayers} onChange={setSelectedLayers} />
            <p className="text-xs text-muted-foreground mt-3">
              {selectedLayers.length === 0 ? (
                <span>Select at least one layer to view analytics</span>
              ) : (
                <span>Displaying {selectedLayers.length} layer{selectedLayers.length !== 1 ? 's' : ''}: {selectedLayers.join(', ')}</span>
              )}
            </p>
          </div>

          {/* Layer Sections */}
          <div className="space-y-16">
            {orderedLayers.length === 0 ? (
              <div className="text-center py-12">
                <Icon name="Layers" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No Layers Selected</h3>
                <p className="text-muted-foreground">Select one or more analytics layers above to view insights</p>
              </div>
            ) : (
              orderedLayers.map((layer) => layerRenderers[layer]?.())
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ServiceDeliveryEfficiency;

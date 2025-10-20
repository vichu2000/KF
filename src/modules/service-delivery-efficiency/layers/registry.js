const registry = {
  priority: ['cognitive','prescriptive','predictive','diagnostic','descriptive'],
  layers: {
    descriptive: {
      filters: ['timePeriod','serviceCategory','partnerType'],
      kpis: ['sla','throughput','avg_resolution','satisfaction'],
      sections: ['kpis','charts','tables','insights'],
      charts: ['ServiceVolumeChart','ServiceFunnelChart','StageCycleTimeChart'],
      tables: ['EfficiencyMatrixHeatmap'],
      insights: ['narrative_summary']
    },
    diagnostic: {
      filters: ['breakdownBy','attributionWindow'],
      kpis: ['sla','throughput','avg_resolution','satisfaction'],
      sections: ['kpis','charts','tables','insights'],
      charts: ['ServiceVolumeChart','StageCycleTimeChart'],
      tables: ['EfficiencyMatrixHeatmap','FactorContributionsTable'],
      insights: ['root_cause_bullets']
    },
    predictive: {
      filters: ['forecastHorizon','scenario'],
      kpis: ['sla','throughput','avg_resolution','satisfaction'],
      sections: ['kpis','charts','tables','insights'],
      charts: ['ServiceVolumeChart','StageCycleTimeChart'],
      tables: [],
      insights: ['forecast_summary']
    },
    prescriptive: {
      filters: ['objective','constraints'],
      kpis: ['sla','throughput','avg_resolution','satisfaction'],
      sections: ['kpis','charts','tables','insights','actions'],
      charts: ['ServiceVolumeChart'],
      tables: ['PrescriptiveActionsTable'],
      insights: ['recommendations']
    },
    cognitive: {
      filters: [],
      kpis: ['sla','throughput','avg_resolution','satisfaction'],
      sections: ['kpis','charts','tables','insights','agent_log'],
      charts: ['ServiceVolumeChart','StageCycleTimeChart'],
      tables: ['EfficiencyMatrixHeatmap'],
      insights: ['conversational_summary','data_health']
    }
  }
};

export default registry;

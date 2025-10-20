import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import KPICard from './components/KPICard';
import ServiceFunnelChart from './components/ServiceFunnelChart';
import EfficiencyMatrixHeatmap from './components/EfficiencyMatrixHeatmap';
import ServiceVolumeChart from './components/ServiceVolumeChart';
import RealTimeAlerts from './components/RealTimeAlerts';
import AIInsights from './components/AIInsights';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import StageCycleTimeChart from './components/StageCycleTimeChart';

const ServiceDeliveryEfficiency = () => {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRealTimeActive, setIsRealTimeActive] = useState(true);
  const [timePeriod, setTimePeriod] = useState('week');
  const [serviceCategory, setServiceCategory] = useState('all');
  const [partnerType, setPartnerType] = useState('all');
  const [efficiencyBenchmark, setEfficiencyBenchmark] = useState('standard');

  // Simulate real-time updates
  useEffect(() => {
    if (isRealTimeActive) {
      const interval = setInterval(() => {
        setLastUpdated(new Date());
      }, 30 * 1000); // Update every 30 seconds for service monitoring

      return () => clearInterval(interval);
    }
  }, [isRealTimeActive]);

  // Add missing data variables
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

  // Organize KPIs into one section with section title (removed Operational Excellence section)
  const kpiSections = [
    {
      title: "Service Performance Metrics",
      description: "Core service delivery performance indicators",
      kpis: [
        {
          title: 'Partner SLA Compliance Rate',
          value: '96.2',
          unit: '%',
          trend: 'up',
          trendValue: '+1.8%',
          threshold: 'excellent',
          description: 'Percentage of services delivered within agreed SLA timeframes by partners',
          icon: 'CheckCircle',
          sparklineData: [94, 94.5, 95, 95.8, 96, 96.2],
          target: 98,
          targetStatus: 'approaching'
        },
        {
          title: 'Service Delivery Throughput',
          value: '2,847',
          unit: 'services/month',
          trend: 'up',
          trendValue: '+347',
          threshold: 'excellent',
          description: 'Total services completed by partners across all categories this month',
          icon: 'TrendingUp',
          sparklineData: [2200, 2350, 2500, 2650, 2750, 2847],
          target: 3000,
          targetStatus: 'approaching'
        },
        {
          title: 'Average Service Resolution Time',
          value: '4.2',
          unit: 'days',
          trend: 'down',
          trendValue: '-0.8 days',
          threshold: 'excellent',
          description: 'Average time from service request to completion across all partner services',
          icon: 'Clock',
          sparklineData: [5.8, 5.2, 4.9, 4.6, 4.4, 4.2],
          target: 3.5,
          targetStatus: 'approaching'
        },
        {
          title: 'SME Satisfaction Score',
          value: '4.6',
          unit: '/5.0',
          trend: 'up',
          trendValue: '+0.2',
          threshold: 'excellent',
          description: 'Average satisfaction rating from SMEs for partner-delivered services',
          icon: 'Heart',
          sparklineData: [4.1, 4.2, 4.3, 4.4, 4.5, 4.6],
          target: 4.8,
          targetStatus: 'on-track'
        },
        {
          title: 'Partner Performance Index',
          value: '87.3',
          unit: '/100',
          trend: 'up',
          trendValue: '+4.2',
          threshold: 'good',
          description: 'Composite score measuring partner reliability, efficiency, and quality',
          icon: 'Star',
          sparklineData: [82, 83.5, 84.8, 85.9, 86.5, 87.3],
          target: 90,
          targetStatus: 'approaching'
        },
        {
          title: 'Cost per Service Delivery',
          value: '£124',
          unit: 'avg',
          trend: 'down',
          trendValue: '-£18',
          threshold: 'excellent',
          description: 'Average cost to deliver services through partner network',
          icon: 'PoundSterling',
          sparklineData: [155, 148, 140, 135, 130, 124],
          target: 120,
          targetStatus: 'approaching'
        },
        {
          title: 'Partner Utilization Rate',
          value: '78.4',
          unit: '%',
          trend: 'up',
          trendValue: '+3.1%',
          threshold: 'good',
          description: 'Percentage of partner capacity being actively utilized for service delivery',
          icon: 'Users',
          sparklineData: [72, 74, 75.5, 76.8, 77.6, 78.4],
          target: 85,
          targetStatus: 'on-track'
        },
        {
          title: 'Service Quality Score',
          value: '4.4',
          unit: '/5.0',
          trend: 'stable',
          trendValue: '±0.0',
          threshold: 'good',
          description: 'Average quality rating across all partner-delivered services',
          icon: 'Award',
          sparklineData: [4.3, 4.3, 4.4, 4.4, 4.4, 4.4],
          target: 4.7,
          targetStatus: 'on-track'
        }
      ]
    }
  ];

  const timePeriodOptions = [
    { value: 'day', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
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

  const formatLastUpdated = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    return date?.toLocaleDateString('en-GB', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-12 px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section with Controls */}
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
              
              {/* Combined Control Panel */}
              <div className="flex flex-col items-end gap-3">
                {/* Combined Partner Network Live with Pause/Resume Button */}
                <button
                  onClick={() => setIsRealTimeActive(!isRealTimeActive)}
                  className={`flex items-center gap-3 px-4 py-3 border rounded-xl transition-all duration-200 hover:shadow-md ${
                    isRealTimeActive 
                      ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' :'bg-card border-border hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${isRealTimeActive ? 'bg-blue-500 animate-pulse' : 'bg-gray-400'}`} />
                    <div className="flex flex-col">
                      <span className={`text-xs font-medium ${isRealTimeActive ? 'text-blue-900' : 'text-card-foreground'}`}>
                        {isRealTimeActive ? 'Partner Network Live' : 'Monitoring Paused'}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Updated {formatLastUpdated(lastUpdated)}
                      </span>
                    </div>
                  </div>
                  <div className="ml-2 flex items-center">
                    <Icon 
                      name={isRealTimeActive ? 'Pause' : 'Play'} 
                      size={14} 
                      className={`${isRealTimeActive ? 'text-blue-700' : 'text-gray-600'} hover:scale-110 transition-transform`}
                    />
                  </div>
                </button>
                
                <Button 
                  variant="default" 
                  size="sm" 
                  iconName="RefreshCw" 
                  iconPosition="left"
                >
                  Refresh
                </Button>
              </div>
            </div>

            {/* Enhanced Filter Controls */}
            <div className="mt-8 p-6 bg-card border border-border rounded-xl">
              <div className="overflow-x-auto scrollbar-hide mb-4">
                <div className="flex items-center gap-6 min-w-fit">
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <Icon name="Calendar" size={16} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-sm font-medium text-card-foreground">Time Period:</span>
                    <Select 
                      value={timePeriod}
                      onChange={setTimePeriod}
                      options={timePeriodOptions}
                      className="min-w-32"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <Icon name="Filter" size={16} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-sm font-medium text-card-foreground">Service Category:</span>
                    <Select 
                      value={serviceCategory}
                      onChange={setServiceCategory}
                      options={serviceCategoryOptions}
                      className="min-w-48"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <Icon name="Users" size={16} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-sm font-medium text-card-foreground">Partner Type:</span>
                    <Select 
                      value={partnerType}
                      onChange={setPartnerType}
                      options={partnerTypeOptions}
                      className="min-w-40"
                    />
                  </div>
                </div>
              </div>
              
              {/* Partner Service Taxonomy Quick Reference */}
              <div className="pt-4 border-t border-border overflow-x-auto scrollbar-hide">
                <div className="flex items-center gap-6 text-xs text-muted-foreground min-w-fit">
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0"></div>
                    <span>Financial Partners: Banks, MFIs (Financing, Credit, Equity, Grants)</span>
                  </div>
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span>Capability Partners: Accelerators, Universities, Vendors (Advisory, Training, Market Access)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* KPI Cards Sections with Titles */}
          <div className="mb-12 space-y-10">
            {kpiSections?.map((section, sectionIndex) => (
              <div key={sectionIndex} className="space-y-6">
                {/* Section Title */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-1 h-8 rounded-full ${sectionIndex === 0 ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
                    <div>
                      <h2 className="text-2xl font-light text-foreground">{section?.title}</h2>
                      <p className="text-sm text-muted-foreground">{section?.description}</p>
                    </div>
                  </div>
                </div>
                
                {/* KPI Cards Grid for this section */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                  {section?.kpis?.map((kpi, index) => (
                    <KPICard
                      key={`${sectionIndex}-${index}`}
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
                  ))}
                </div>

                {/* AI Insights for KPI Section */}
                <AIInsights 
                  sectionTitle={section?.title}
                  sectionData={section?.kpis}
                  sectionType="performance"
                />
              </div>
            ))}
          </div>

          {/* Main Analytics Section */}
          <div className="mb-12">
            {/* Section Title for Charts */}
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
              {/* Service Volume & Efficiency Chart - 2/3 width */}
              <div className="xl:col-span-2">
                <ServiceVolumeChart 
                  timePeriod={timePeriod}
                  serviceCategory={serviceCategory}
                  partnerType={partnerType}
                />
              </div>
              
              {/* Real-time Alerts - 1/3 width */}
              <div className="xl:col-span-1">
                <RealTimeAlerts />
              </div>
            </div>

            {/* AI Insights for Analytics Section */}
            <AIInsights 
              sectionTitle="Service Volume & Performance Analytics"
              sectionData={volumeData}
              sectionType="analytics"
            />
          </div>

          {/* Service Funnel & Efficiency Matrix */}
          <div className="mb-12">
            {/* Section Title for Service Analysis */}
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
              {/* Row 1: Service Funnel and Stage Cycle-Time (Two columns on ≥lg) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left: Funnel */}
                <div>
                  <ServiceFunnelChart 
                    serviceCategory={serviceCategory}
                    partnerType={partnerType}
                  />
                </div>
                
                {/* Right: Stage Cycle-Time (Box Plots) */}
                <div>
                  <StageCycleTimeChart 
                    serviceCategory={serviceCategory}
                    partnerType={partnerType}
                  />
                </div>
              </div>
              
              {/* Row 2: Efficiency Matrix Heatmap (Full width) */}
              <div>
                <EfficiencyMatrixHeatmap 
                  benchmarkType={efficiencyBenchmark}
                  partnerType={partnerType}
                />
              </div>
            </div>

            {/* AI Insights for Service Flow Section */}
            <AIInsights 
              sectionTitle="Service Flow & Efficiency Analysis"
              sectionData={{ 
                funnel: funnelData,
                efficiency: matrixData
              }}
              sectionType="efficiency"
            />
          </div>

          {/* Partner Performance Overview Section */}
          <div className="mb-12">
            {/* Section Title */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 rounded-full bg-teal-500"></div>
                <div>
                  <h2 className="text-2xl font-light text-foreground">Partner Performance Overview</h2>
                  <p className="text-sm text-muted-foreground">Strategic partner ecosystem health and performance insights</p>
                </div>
              </div>
            </div>
            
            {/* Partner Performance Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Top Performing Partners */}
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
                            partner?.category === 'Financial' ?'bg-emerald-100 text-emerald-700' :'bg-blue-100 text-blue-700'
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

              {/* Partner Network Health */}
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Icon name="Shield" size={20} className="text-teal-600" />
                    <h3 className="text-lg font-medium text-foreground">Partner Network Health</h3>
                  </div>
                  <span className="text-sm text-muted-foreground">Live Status</span>
                </div>
                
                <div className="space-y-6">
                  {/* Active Partners Summary */}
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

                  {/* Partner Categories Breakdown */}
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
                          <div 
                            className={`h-2 rounded-full bg-${category?.color}-500`}
                            style={{ width: `${category?.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recent Partner Activities */}
                  <div className="pt-4 border-t border-border">
                    <h4 className="text-sm font-medium text-foreground mb-3">Recent Activities</h4>
                    <div className="space-y-2">
                      {[
                        { action: 'New partner onboarded', partner: 'Metro Bank SME', time: '2h ago', type: 'success' },
                        { action: 'SLA compliance issue', partner: 'Quick Capital Ltd', time: '4h ago', type: 'warning' },
                        { action: 'Partnership renewed', partner: 'Cambridge Innovation', time: '1d ago', type: 'success' }
                      ]?.map((activity, index) => (
                        <div key={index} className="flex items-center gap-3 text-xs">
                          <div className={`w-2 h-2 rounded-full ${
                            activity?.type === 'success' ? 'bg-green-500' : 'bg-yellow-500'
                          }`}></div>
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

            {/* AI Insights for Partner Performance */}
            <AIInsights 
              sectionTitle="Partner Performance Overview"
              sectionData={{
                partners: partnerData,
                networkHealth: networkHealthData,
                insights: partnerInsightsData
              }}
              sectionType="partner_performance"
            />
          </div>

          {/* Footer Information with Horizontal Scroll */}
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
                  <Button variant="outline" size="sm" iconName="Download" iconPosition="left" className="whitespace-nowrap">
                    Export Partner Report
                  </Button>
                  <Button variant="outline" size="sm" iconName="Share2" iconPosition="left" className="whitespace-nowrap">
                    Share with Leadership
                  </Button>
                  <Button variant="outline" size="sm" iconName="Settings" iconPosition="left" className="whitespace-nowrap">
                    Configure Alerts
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ServiceDeliveryEfficiency;
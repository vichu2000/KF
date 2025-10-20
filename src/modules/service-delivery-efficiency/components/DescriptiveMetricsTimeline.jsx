import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';

const data = [
  { month: 'Jan', sla: 92, throughput: 1200, resolution: 2.5, cost: 4500 },
  { month: 'Feb', sla: 94, throughput: 1350, resolution: 2.3, cost: 4200 },
  { month: 'Mar', sla: 91, throughput: 1280, resolution: 2.8, cost: 4800 },
  { month: 'Apr', sla: 95, throughput: 1450, resolution: 2.1, cost: 3900 },
  { month: 'May', sla: 93, throughput: 1380, resolution: 2.4, cost: 4100 },
  { month: 'Jun', sla: 96, throughput: 1520, resolution: 2.0, cost: 3800 }
];

const DescriptiveMetricsTimeline = () => {
  return (
    <div className="w-full h-96 bg-card border border-border rounded-xl p-6">
      <div className="mb-4">
        <h3 className="text-lg font-medium text-foreground">Service Metrics Timeline</h3>
        <p className="text-sm text-muted-foreground">SLA Compliance, Throughput, Resolution Time, and Cost trends</p>
      </div>
      
      <ResponsiveContainer width="100%" height={320}>
        <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
          <YAxis yAxisId="left" stroke="var(--color-blue-600)" />
          <YAxis yAxisId="right" orientation="right" stroke="var(--color-emerald-600)" />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }}
            cursor={{ fill: 'rgba(0,0,0,0.05)' }}
          />
          <Legend />
          <Line yAxisId="left" type="monotone" dataKey="sla" stroke="var(--color-primary)" strokeWidth={2} name="SLA %" />
          <Bar yAxisId="right" dataKey="throughput" fill="var(--color-secondary)" name="Throughput" opacity={0.7} />
          <Line yAxisId="left" type="monotone" dataKey="resolution" stroke="var(--color-warning)" strokeWidth={2} name="Resolution (days)" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DescriptiveMetricsTimeline;

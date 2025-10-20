import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { cause: 'Partner Delays', impact: 28, cumulative: 28 },
  { cause: 'Resource Shortage', impact: 18, cumulative: 46 },
  { cause: 'Process Issues', impact: 15, cumulative: 61 },
  { cause: 'System Downtime', impact: 12, cumulative: 73 },
  { cause: 'External Factors', impact: 8, cumulative: 81 },
  { cause: 'Other', impact: 7, cumulative: 88 }
];

const DiagnosticWaterfallChart = () => {
  return (
    <div className="w-full h-96 bg-card border border-border rounded-xl p-6">
      <div className="mb-4">
        <h3 className="text-lg font-medium text-foreground">Root Cause Analysis (Pareto)</h3>
        <p className="text-sm text-muted-foreground">Top drivers of SLA breaches and delays</p>
      </div>
      
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="cause" stroke="var(--color-muted-foreground)" angle={-15} textAnchor="end" height={80} />
          <YAxis yAxisId="left" stroke="var(--color-destructive)" />
          <YAxis yAxisId="right" orientation="right" stroke="var(--color-primary)" />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }}
            cursor={{ fill: 'rgba(0,0,0,0.05)' }}
          />
          <Legend />
          <Bar yAxisId="left" dataKey="impact" fill="var(--color-destructive)" name="Impact %" />
          <Line yAxisId="right" type="monotone" dataKey="cumulative" stroke="var(--color-primary)" strokeWidth={2} name="Cumulative %" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DiagnosticWaterfallChart;

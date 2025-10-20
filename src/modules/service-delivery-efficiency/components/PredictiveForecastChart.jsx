import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

const data = [
  { month: 'Jan', actual: 92, forecast: 92, upper: 95, lower: 89 },
  { month: 'Feb', actual: 94, forecast: 93, upper: 96, lower: 90 },
  { month: 'Mar', actual: 91, forecast: 91, upper: 95, lower: 87 },
  { month: 'Apr', actual: 95, forecast: 93, upper: 96, lower: 90 },
  { month: 'May', forecast: 94, upper: 97, lower: 91 },
  { month: 'Jun', forecast: 95, upper: 98, lower: 92 },
  { month: 'Jul', forecast: 96, upper: 99, lower: 93 }
];

const PredictiveForecastChart = () => {
  return (
    <div className="w-full h-96 bg-card border border-border rounded-xl p-6">
      <div className="mb-4">
        <h3 className="text-lg font-medium text-foreground">SLA Forecast (6 months)</h3>
        <p className="text-sm text-muted-foreground">Predicted compliance with 80% confidence band</p>
      </div>
      
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
          <defs>
            <linearGradient id="colorUpper" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }}
            cursor={{ fill: 'rgba(0,0,0,0.05)' }}
          />
          <Legend />
          <Area type="monotone" dataKey="upper" stroke="none" fill="url(#colorUpper)" name="Upper Bound (80% CI)" />
          <Area type="monotone" dataKey="forecast" stroke="var(--color-primary)" fill="url(#colorForecast)" name="Forecast" strokeWidth={2} />
          <Line type="monotone" dataKey="actual" stroke="var(--color-secondary)" strokeWidth={2} name="Actual" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PredictiveForecastChart;

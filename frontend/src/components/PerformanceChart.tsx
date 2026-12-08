import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatINR } from '../data/demoSeeds';
import { DailyMetric } from '../types';

interface PerformanceChartProps {
  chartData: DailyMetric[];
  chartFilter: 'all' | 'wa' | 'ig';
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    payload: { day: string; waClicks: number; igClicks: number; totalSales: number };
  }>;
  label?: string;
}

function ChartTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;
  return (
    <div className="px-3.5 py-2.5 rounded-md bg-spotlight text-on-spotlight border border-spotlight-border shadow-lg">
      <p className="font-mono text-mono-sm font-semibold text-marigold mb-1">
        {label} 6:00 PM • {row.waClicks} WA Clicks
      </p>
      {payload.map((entry) => (
        <p key={entry.name} className="font-mono text-[12px] flex items-center gap-2 tabular-nums">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span>{entry.name}:</span>
          <span className="font-semibold">{formatINR(entry.value)}</span>
        </p>
      ))}
    </div>
  );
}

export function PerformanceChart({ chartData, chartFilter }: PerformanceChartProps) {
  return (
    <div className="w-full h-60">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="waFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#059669" stopOpacity={0.26} />
              <stop offset="95%" stopColor="#059669" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="igFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EA580C" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#EA580C" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="#E7E5E4" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fill: '#57534E', fontSize: 12, fontFamily: 'Plus Jakarta Sans' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `₹${Math.round(Number(v) / 1000)}k`}
            tick={{ fill: '#57534E', fontSize: 11, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
            width={46}
          />
          <Tooltip content={<ChartTooltip />} />
          {(chartFilter === 'all' || chartFilter === 'ig') && (
            <Area
              type="monotone"
              dataKey="instagramSales"
              name="Instagram"
              stroke="#EA580C"
              strokeWidth={2.5}
              fill="url(#igFill)"
              animationDuration={450}
            />
          )}
          {(chartFilter === 'all' || chartFilter === 'wa') && (
            <Area
              type="monotone"
              dataKey="whatsappSales"
              name="WhatsApp"
              stroke="#059669"
              strokeWidth={2.5}
              fill="url(#waFill)"
              animationDuration={450}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

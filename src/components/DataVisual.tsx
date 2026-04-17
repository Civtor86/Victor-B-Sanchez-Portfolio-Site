import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { name: 'Jan', val: 30 },
  { name: 'Feb', val: 45 },
  { name: 'Mar', val: 35 },
  { name: 'Apr', val: 60 },
  { name: 'May', val: 55 },
  { name: 'Jun', val: 75 },
  { name: 'Jul', val: 80 },
];

export function DataVisual() {
  return (
    <div className="w-full h-48 opacity-40 group-hover:opacity-70 transition-opacity">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area 
            type="monotone" 
            dataKey="val" 
            stroke="#3b82f6" 
            fillOpacity={1} 
            fill="url(#colorVal)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

import React from 'react';

interface DataPoint {
  date: string;
  value: number;
}

interface OverviewChartProps {
  data: DataPoint[];
  title: string;
  subtitle?: string;
  height?: number;
  color?: string;
}

const OverviewChart: React.FC<OverviewChartProps> = ({
  data,
  title,
  subtitle,
  height = 200,
  color = '#2563EB',
}) => {
  // Find maximum value for scaling
  const maxValue = Math.max(...data.map(d => d.value));
  
  // Placeholder for future chart implementation
  // In a real app, you'd use a charting library like recharts, chart.js, etc.
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      
      <div style={{ height: `${height}px` }} className="relative">
        {/* This is a simplified chart visualization */}
        <div className="flex items-end justify-between h-full">
          {data.map((point, index) => {
            const barHeight = (point.value / maxValue) * 100;
            
            return (
              <div key={index} className="flex flex-col items-center flex-1">
                <div 
                  style={{ 
                    height: `${barHeight}%`,
                    backgroundColor: color,
                    opacity: 0.8
                  }}
                  className="w-full max-w-[30px] rounded-t transition-all duration-300 hover:opacity-100"
                ></div>
                <span className="text-xs text-gray-500 mt-2">{point.date}</span>
              </div>
            );
          })}
        </div>
        
        {/* Y-axis labels would be here */}
        <div className="absolute top-0 left-0 bottom-0 flex flex-col justify-between text-xs text-gray-400">
          <span>{maxValue}</span>
          <span>{Math.round(maxValue / 2)}</span>
          <span>0</span>
        </div>
      </div>
    </div>
  );
};

export default OverviewChart;
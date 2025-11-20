import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  colorClass?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon: Icon, trend, colorClass = "bg-white" }) => {
  return (
    <div className={`${colorClass} rounded-xl p-6 shadow-sm border border-slate-100 transition-all hover:shadow-md`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
        <div className="p-2 bg-slate-100 rounded-lg">
          <Icon className="w-5 h-5 text-slate-600" />
        </div>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-2xl font-bold text-slate-800">{value}</span>
        {trend && <span className="text-xs text-emerald-600 font-medium mb-1">{trend}</span>}
      </div>
    </div>
  );
};
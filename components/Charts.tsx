import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell
} from 'recharts';
import { GenreAnalytics } from '../types';

interface ChartsProps {
  data: GenreAnalytics[];
}

const COLORS = ['#0ea5e9', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444', '#ec4899'];

export const Charts: React.FC<ChartsProps> = ({ data }) => {
  // 准备散点图数据：价格 vs 评分 vs 热度
  const scatterData = data.map(item => ({
    x: item.averagePrice,
    y: item.averageRating,
    z: item.totalReviewCount,
    genreId: item.genreId,
    name: item.sampleItemName,
    score: item.selectionScore
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* 选品矩阵：价格 vs 评分 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800">选品矩阵 (价格 vs 评分)</h3>
            <p className="text-xs text-slate-500">寻找高评分(上方)且评论数多(大圆)的潜力类目</p>
          </div>
          <span className="text-[10px] bg-brand-50 text-brand-600 px-2 py-1 rounded">气泡大小 = 评论热度</span>
        </div>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                type="number" 
                dataKey="x" 
                name="平均价格" 
                unit="円" 
                tick={{fontSize: 12}} 
                stroke="#94a3b8"
                label={{ value: '平均价格 (円)', position: 'bottom', offset: 0, fontSize: 12 }}
              />
              <YAxis 
                type="number" 
                dataKey="y" 
                name="平均评分" 
                domain={[2.5, 5]} 
                tick={{fontSize: 12}} 
                stroke="#94a3b8"
                label={{ value: '平均评分', angle: -90, position: 'insideLeft', fontSize: 12 }}
              />
              <ZAxis type="number" dataKey="z" range={[100, 1000]} name="总评论数" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="bg-white p-3 border border-slate-100 shadow-lg rounded-lg text-xs z-50">
                      <p className="font-bold text-brand-600 mb-1">Genre ID: {d.genreId}</p>
                      <p className="text-slate-700 mb-1 line-clamp-2 max-w-[200px]">{d.name}</p>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 text-slate-500">
                        <span>价格: ¥{d.x}</span>
                        <span>评分: {d.y}</span>
                        <span>评论: {d.z}</span>
                        <span>选品分: {d.score}</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }} />
              <Scatter name="Genres" data={scatterData} fill="#8884d8">
                {scatterData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 柱状图：热度与得分排行 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-2">Top Genre 选品指数排行</h3>
        <p className="text-xs text-slate-500 mb-6">综合了评论量(热度)与评分(质量)的选品得分</p>
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(0, 8)} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis 
                dataKey="genreId" 
                type="category" 
                tick={{fontSize: 11, fill: '#64748b'}} 
                width={60} 
                tickLine={false} 
                axisLine={false} 
              />
              <Tooltip 
                cursor={{fill: '#f8fafc'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
              />
              <Bar dataKey="selectionScore" name="选品指数" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={20}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
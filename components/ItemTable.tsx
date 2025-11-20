import React from 'react';
import { RakutenItem } from '../types';
import { Star, ExternalLink, TrendingUp } from 'lucide-react';

interface ItemTableProps {
  items: RakutenItem[];
}

export const ItemTable: React.FC<ItemTableProps> = ({ items }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800">商品详细数据</h3>
        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">Top {items.length} Items</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-700 font-semibold">
            <tr>
              <th className="px-6 py-4">商品名称 (Item Name)</th>
              <th className="px-6 py-4">Genre ID</th>
              <th className="px-6 py-4">价格</th>
              <th className="px-6 py-4 text-center">评分</th>
              <th className="px-6 py-4 text-right">评论数 (热度)</th>
              <th className="px-6 py-4 text-center">链接</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item, index) => (
              <tr key={`${item.itemCode}-${index}`} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 max-w-sm">
                  <div className="flex gap-3 items-center">
                    {item.mediumImageUrls && item.mediumImageUrls.length > 0 ? (
                      <img 
                        src={item.mediumImageUrls[0].imageUrl} 
                        alt="" 
                        className="w-10 h-10 rounded object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center shrink-0">
                        <TrendingUp className="w-5 h-5 text-slate-300" />
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="line-clamp-2 font-medium text-slate-800 text-xs sm:text-sm" title={item.itemName}>
                        {item.itemName}
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5">{item.shopName}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-mono bg-slate-100 text-slate-600 border border-slate-200">
                    {item.genreId}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-brand-600">
                  ¥{item.itemPrice.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-1 text-xs font-medium">
                    <Star className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                    <span>{item.reviewAverage.toFixed(1)}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right font-mono">
                  {item.reviewCount.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-center">
                  <a 
                    href={item.itemUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-brand-500 hover:text-brand-700 hover:bg-brand-50 p-2 rounded-full inline-block transition-colors"
                    title="在乐天查看"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
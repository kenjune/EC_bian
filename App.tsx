import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { MetricCard } from './components/MetricCard';
import { Charts } from './components/Charts';
import { ItemTable } from './components/ItemTable';
import { searchItems } from './services/rakutenApi';
import { processData } from './utils/analyticsUtils';
import { GenreAnalytics, DashboardStats, RakutenItem } from './types';
import { ShoppingBag, MessageCircle, DollarSign, Tag, AlertCircle, Loader2, Settings } from 'lucide-react';

// 更新为您提供的第二个 Application ID
const DEFAULT_APP_ID = '1025149716987987156';

const App: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [appId, setAppId] = useState(DEFAULT_APP_ID);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [genreData, setGenreData] = useState<GenreAnalytics[]>([]);
  const [rawItems, setRawItems] = useState<RakutenItem[]>([]);

  const handleAppIdChange = (newId: string) => {
    setAppId(newId);
    // 当用户尝试修改ID时，清除旧的错误信息，给用户正向反馈
    if (error && (error.includes('applicationId') || error.includes('400'))) {
      setError(null);
    }
  };

  const handleSearch = useCallback(async () => {
    if (!keyword.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await searchItems(keyword, appId);
      
      if (!response || !response.Items || response.Items.length === 0) {
        setError('未找到相关商品，请检查关键词拼写或尝试其他词汇。');
        setStats(null);
        setGenreData([]);
        setRawItems([]);
        return;
      }

      const { genres, stats, allItems } = processData(response.Items);
      
      setGenreData(genres);
      setStats(stats);
      setRawItems(allItems);

    } catch (err: any) {
      const msg = err.message || '搜索失败';
      setError(msg);
      
      // 如果是 Application ID 错误，可以引导用户
      if (msg.includes('applicationId') || msg.includes('400')) {
        setError(`${msg} (请检查右上角设置中的 Application ID 是否有效)`);
      }
    } finally {
      setLoading(false);
    }
  }, [keyword, appId]);

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <Header 
        keyword={keyword} 
        setKeyword={setKeyword} 
        appId={appId}
        setAppId={handleAppIdChange}
        onSearch={handleSearch} 
        loading={loading}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 欢迎状态 */}
        {!hasSearched && (
          <div className="flex flex-col items-center justify-center mt-20 text-center animate-fade-in">
            <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-100 max-w-lg">
              <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-brand-500" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-3">乐天市场选品分析工具</h2>
              <p className="text-slate-500 mb-6">输入关键词 (如 "シャツ", "福袋")，分析商品热度、价格趋势及潜力类目。</p>
              <div className="flex flex-wrap gap-2 justify-center text-xs text-slate-400 mb-4">
                <span className="px-2 py-1 bg-slate-100 rounded">选品推荐</span>
                <span className="px-2 py-1 bg-slate-100 rounded">竞品分析</span>
                <span className="px-2 py-1 bg-slate-100 rounded">价格趋势</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 border-t border-slate-100 pt-4 mt-2">
                <Settings className="w-3 h-3" />
                <span>可在右上角设置中更换 API ID</span>
              </div>
            </div>
          </div>
        )}

        {/* 错误提示 */}
        {error && (
          <div className="max-w-4xl mx-auto bg-red-50 border border-red-100 text-red-700 px-6 py-4 rounded-xl flex items-center gap-3 mb-8 shadow-sm animate-fade-in">
            <AlertCircle className="w-6 h-6 shrink-0 text-red-500" />
            <div>
              <p className="font-medium">请求出错</p>
              <p className="text-sm opacity-90">{error}</p>
            </div>
          </div>
        )}

        {/* 加载状态 */}
        {loading && (
          <div className="flex justify-center items-center h-64">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="w-12 h-12 text-brand-500 animate-spin" />
              <p className="text-slate-500 text-sm font-medium">正在分析市场数据...</p>
            </div>
          </div>
        )}

        {/* 仪表盘内容 */}
        {!loading && stats && (
          <div className="space-y-8 animate-fade-in">
            {/* 关键指标 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard 
                title="最具潜力 Genre ID" 
                value={stats.topGenreId} 
                icon={Tag} 
                trend="综合热度与评分推荐"
                colorClass="bg-gradient-to-br from-blue-50 to-white border-blue-100"
              />
              <MetricCard 
                title="平均市场价格" 
                value={`¥${stats.averagePrice.toLocaleString()}`} 
                icon={DollarSign} 
                colorClass="bg-white"
              />
              <MetricCard 
                title="累计评论热度" 
                value={stats.totalReviews.toLocaleString()} 
                icon={MessageCircle} 
                trend="Top 30 商品总和"
                colorClass="bg-white"
              />
              <MetricCard 
                title="样本数量" 
                value={stats.totalItems} 
                icon={ShoppingBag} 
                colorClass="bg-white"
              />
            </div>

            {/* 图表分析 */}
            <Charts data={genreData} />

            {/* 商品列表 */}
            <ItemTable items={rawItems} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
import React, { useState } from 'react';
import { Search, TrendingUp, Settings, X } from 'lucide-react';

interface HeaderProps {
  keyword: string;
  setKeyword: (k: string) => void;
  appId: string;
  setAppId: (id: string) => void;
  onSearch: () => void;
  loading: boolean;
}

export const Header: React.FC<HeaderProps> = ({ 
  keyword, 
  setKeyword, 
  appId,
  setAppId,
  onSearch, 
  loading 
}) => {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <div className="bg-brand-600 p-2 rounded-lg">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 hidden sm:block">
            Rakuten <span className="text-brand-600">Analyzer</span>
          </h1>
        </div>

        <div className="flex-1 max-w-xl flex gap-2">
          <div className="relative group flex-1">
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSearch()}
              placeholder="输入关键词 (例如: シャツ, 福袋)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-300 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all outline-none text-sm"
            />
            <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5 group-focus-within:text-brand-500" />
          </div>
          
          <button
            onClick={onSearch}
            disabled={loading}
            className="bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {loading ? '分析中...' : '搜索'}
          </button>
        </div>

        <div className="flex items-center">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-full transition-colors ${showSettings ? 'bg-slate-100 text-brand-600' : 'text-slate-500 hover:bg-slate-100'}`}
            title="设置 Application ID"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="border-t border-slate-100 bg-slate-50 animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-4">
              <span className="text-xs font-medium text-slate-500 whitespace-nowrap">Application ID:</span>
              <input 
                type="text" 
                value={appId}
                onChange={(e) => setAppId(e.target.value)}
                className="flex-1 max-w-md px-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-1 focus:ring-brand-500 outline-none font-mono text-slate-600"
                placeholder="输入 Rakuten Application ID"
              />
              <button 
                onClick={() => setShowSettings(false)}
                className="ml-auto text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 pl-[88px]">
              提示：如果遇到 "specify valid applicationId" 错误，请尝试更换有效的 ID。
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
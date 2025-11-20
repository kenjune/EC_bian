import { RakutenResponse } from '../types';

const BASE_URL = 'https://app.rakuten.co.jp/services/api/IchibaItem/Search/20220601';

/**
 * 搜索商品
 */
export const searchItems = async (keyword: string, appId: string): Promise<RakutenResponse> => {
  if (!keyword || !keyword.trim()) {
    throw new Error("关键词不能为空");
  }
  if (!appId || !appId.trim()) {
    throw new Error("Application ID 不能为空");
  }

  // 构建URL参数
  const params = new URLSearchParams({
    applicationId: appId.trim(),
    keyword: keyword.trim(),
    format: 'json',
    hits: '30', // 获取30个样本进行统计
    sort: '-reviewCount', // 按评论数降序，优先分析热销品
    // imageFlag: '1' // 确保有图
  });

  const url = `${BASE_URL}?${params.toString()}`;

  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      // 尝试解析API返回的详细错误信息
      const errorData = await response.json().catch(() => null);
      
      // 乐天API错误格式通常为 { error: string, error_description: string }
      let errorMessage = `API Error: ${response.status}`;
      
      if (errorData) {
        if (errorData.error_description) {
          errorMessage = errorData.error_description;
        } else if (errorData.error) {
          errorMessage = `API Error: ${errorData.error}`;
        }
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data as RakutenResponse;
  } catch (error: any) {
    console.error('Error fetching Rakuten data:', error);
    // 重新抛出错误以便UI层捕获
    throw new Error(error.message || '网络请求失败');
  }
};
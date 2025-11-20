import { ItemWrapper, GenreAnalytics, DashboardStats, RakutenItem } from '../types';

/**
 * 计算选品潜力指数 (0-100)
 * 逻辑：热度(评论数)越高 + 评分越高 = 指数越高
 */
const calculateSelectionScore = (avgRating: number, totalReviews: number, itemCount: number): number => {
  // 归一化评分 (3.0 - 5.0 映射到 0-1)
  const ratingFactor = Math.max(0, (avgRating - 3) / 2);
  
  // 简单的对数平滑评论数作为热度因子
  const reviewFactor = Math.min(1, Math.log10(totalReviews + 1) / 4); // 假设10000条评论为满分
  
  // 综合得分
  const rawScore = (ratingFactor * 0.6 + reviewFactor * 0.4) * 100;
  return Math.round(rawScore);
};

/**
 * 处理API返回的原始数据，按GenreID聚合
 */
export const processData = (items: ItemWrapper[]): { 
  genres: GenreAnalytics[], 
  stats: DashboardStats,
  allItems: RakutenItem[] 
} => {
  const genreMap = new Map<string, {
    items: RakutenItem[];
    totalPrice: number;
    totalReviews: number;
    totalRating: number;
    minPrice: number;
    maxPrice: number;
    sampleName: string;
  }>();

  let totalItems = 0;
  let globalTotalPrice = 0;
  let globalTotalReviews = 0;
  const allItems: RakutenItem[] = [];

  items.forEach((wrapper) => {
    const item = wrapper.Item;
    allItems.push(item);
    totalItems++;
    globalTotalPrice += item.itemPrice;
    globalTotalReviews += item.reviewCount;

    const currentGenre = genreMap.get(item.genreId);

    if (currentGenre) {
      currentGenre.items.push(item);
      currentGenre.totalPrice += item.itemPrice;
      currentGenre.totalReviews += item.reviewCount;
      currentGenre.totalRating += item.reviewAverage;
      currentGenre.minPrice = Math.min(currentGenre.minPrice, item.itemPrice);
      currentGenre.maxPrice = Math.max(currentGenre.maxPrice, item.itemPrice);
    } else {
      // 只需要拿到返回的每个genreId的一个sampleName即可
      genreMap.set(item.genreId, {
        items: [item],
        totalPrice: item.itemPrice,
        totalReviews: item.reviewCount,
        totalRating: item.reviewAverage,
        minPrice: item.itemPrice,
        maxPrice: item.itemPrice,
        sampleName: item.itemName, // 保留原始名称作为参考
      });
    }
  });

  // 转换为数组并计算分析指标
  const genres: GenreAnalytics[] = Array.from(genreMap.entries()).map(([id, data]) => {
    const avgRating = parseFloat((data.totalRating / data.items.length).toFixed(2));
    
    return {
      genreId: id,
      sampleItemName: data.sampleName,
      itemCount: data.items.length,
      averagePrice: Math.round(data.totalPrice / data.items.length),
      totalReviewCount: data.totalReviews,
      averageRating: avgRating,
      minPrice: data.minPrice,
      maxPrice: data.maxPrice,
      selectionScore: calculateSelectionScore(avgRating, data.totalReviews, data.items.length)
    };
  });

  // 排序：默认按“选品指数”降序，帮助用户发现好产品
  genres.sort((a, b) => b.selectionScore - a.selectionScore);

  const stats: DashboardStats = {
    totalItems,
    totalReviews: globalTotalReviews,
    averagePrice: totalItems > 0 ? Math.round(globalTotalPrice / totalItems) : 0,
    topGenreId: genres.length > 0 ? genres[0].genreId : 'N/A',
  };

  return { genres, stats, allItems };
};
// 乐天API返回的图片对象结构
export interface ImageUrl {
  imageUrl: string;
}

// 乐天API返回的单个商品对象结构
export interface RakutenItem {
  itemCode: string;
  itemName: string;
  itemPrice: number;
  itemUrl: string;
  genreId: string;
  mediumImageUrls: ImageUrl[];
  reviewCount: number;
  reviewAverage: number;
  shopName: string;
  shopUrl: string;
  availability: number;
  creditCardFlag: number;
  postageFlag: number; 
  tagIds: number[];
}

// API返回的包装层
export interface ItemWrapper {
  Item: RakutenItem;
}

// API 顶层响应
export interface RakutenResponse {
  count: number;
  page: number;
  first: number;
  last: number;
  hits: number;
  carrier: number;
  pageCount: number;
  Items: ItemWrapper[];
  GenreInformation: any[]; 
}

// 我们分析后的聚合数据结构
export interface GenreAnalytics {
  genreId: string;
  sampleItemName: string; // 用于展示的一个代表性商品名
  itemCount: number;
  averagePrice: number;
  totalReviewCount: number; // 衡量热度
  averageRating: number; // 衡量满意度
  minPrice: number;
  maxPrice: number;
  selectionScore: number; // 新增：选品潜力指数 (0-100)
}

// 统计摘要
export interface DashboardStats {
  totalItems: number;
  totalReviews: number;
  averagePrice: number;
  topGenreId: string;
}
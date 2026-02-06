
export interface Article {
  id: string;
  headline: string;
  source: string;
  timestamp: string;
  summary: string;
  url: string;
  category: string;
}

export type Category = 'All' | 'AI' | 'Startups' | 'Big Tech' | 'Programming' | 'Security' | 'Gadgets';

export interface AppState {
  articles: Article[];
  savedArticles: Article[];
  activeCategory: Category;
  isLoading: boolean;
  view: 'today' | 'saved';
}

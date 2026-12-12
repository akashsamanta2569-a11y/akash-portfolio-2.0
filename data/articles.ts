export interface ArticleItem {
  id: string;
  title: string;
  platform: string;
  description: string;
  publicationDate: string;
  articleUrl: string;
}

/**
 * Verified technical articles and publications registry.
 * Keep empty until real published articles are added.
 * When empty, the Articles section and its navigation link are automatically hidden.
 */
export const ARTICLES: ArticleItem[] = [];

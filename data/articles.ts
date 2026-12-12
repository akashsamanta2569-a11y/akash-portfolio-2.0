export interface ArticleItem {
  id: string;
  title: string;
  platform: string;
  description: string;
  publicationDate: string;
  articleUrl: string;
}

export const ARTICLES: ArticleItem[] = [
  {
    id: "memoryvault-browser-demo",
    title: "Designing a browser-local vault and a separate sample mode",
    platform: "Portfolio",
    description: "How MemoryVault separates sample data, saves notes locally, and merges versioned JSON backups.",
    publicationDate: "2026-12-13",
    articleUrl: "/memoryvault/case-study.html",
  },
];

export type KnowledgeCategory =
  | "Artificial Intelligence"
  | "Technology"
  | "Business"
  | "Productivity"
  | "Innovation"
  | "Tutorials"
  | "Digital Skills";

export interface KnowledgeArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface KnowledgeArticle {
  slug: string;
  title: string;
  category: KnowledgeCategory;
  excerpt: string;
  readTime: string;
  publishedLabel: string;
  featured?: boolean;
  tags: string[];
  sections: KnowledgeArticleSection[];
}

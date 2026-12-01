export type News = {
  id: string;
  reporter: string;
  headline: string;
  publishedAt: string;
};

export function createNews(reporter: string, headline: string): News {
  return {
    id: crypto.randomUUID(),
    reporter,
    headline: headline.trim(),
    publishedAt: new Date().toISOString(),
  };
}

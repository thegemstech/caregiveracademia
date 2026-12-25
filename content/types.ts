/** A CMS page: one block of rich text, plus its search title and description. */
export type Page = {
  slug: string;
  title: string;
  seoTitle?: string;
  seoDesc?: string;
  html: string;
};
/** A CMS post: a course, a team member or a guide. */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  html: string;
  seoTitle?: string;
  seoDesc?: string;
  /** Saved as a draft in the CMS until someone approves and publishes it. */
  draft?: boolean;
};
export type MenuItem = { label: string; url: string; children?: MenuItem[] };

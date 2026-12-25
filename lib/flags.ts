const on = (value?: string) => value === "true";
const development = process.env.NODE_ENV === "development";
/** A private review build. Search engines are told to stay away. */
export const preview = on(process.env.NEXT_PUBLIC_PREVIEW) || development;
/** Only for the built-in wording. In the CMS, a guide is either draft or published. */
export const showDrafts = preview || on(process.env.NEXT_PUBLIC_PUBLISH_GUIDE);

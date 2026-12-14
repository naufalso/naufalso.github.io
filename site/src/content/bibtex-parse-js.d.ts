declare module "bibtex-parse-js" {
  type Entry = {
    citationKey?: string;
    entryType: string;
    entryTags?: Record<string, string>;
  };
  const bibtex: { toJSON(source: string): Entry[] };
  export default bibtex;
}
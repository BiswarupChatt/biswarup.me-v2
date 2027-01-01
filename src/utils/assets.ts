const files = import.meta.glob<string>(
  "/src/assets/**/*.{png,jpg,jpeg,webp,svg,pdf}",
  { eager: true, query: "?url", import: "default" }
);

// Turns a path from a content file into its built URL.
export const assetUrl = (path?: string): string | undefined =>
  path ? files[path] : undefined;

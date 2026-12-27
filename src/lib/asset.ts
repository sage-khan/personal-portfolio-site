// Prefix a file in public/ with the base path, so plain <img> tags work under a sub-path (GitHub Pages).
// Links made with next/link get the base path from Next itself and do not need this.
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

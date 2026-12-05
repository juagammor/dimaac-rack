const basePath = process.env.NODE_ENV === "production" ? "/js" : "";

export function withPublicBasePath(path: string): string {
  if (!basePath || !path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  if (path === basePath || path.startsWith(`${basePath}/`)) {
    return path;
  }

  return `${basePath}${path}`;
}

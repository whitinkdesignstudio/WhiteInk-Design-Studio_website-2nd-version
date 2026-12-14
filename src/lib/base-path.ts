export const BASE_PATH =
  process.env.NODE_ENV === "production"
    ? "/WhiteInk-Design-Studio_website-2nd-version"
    : "";

export function withBasePath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return path;
  }

  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    return path;
  }

  return `${BASE_PATH}${path}`;
}

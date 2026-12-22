export const basePath = process.env.__NEXT_ROUTER_BASEPATH || "";

export function asset(file) {
  return `${basePath}/assets/images/${file}`;
}

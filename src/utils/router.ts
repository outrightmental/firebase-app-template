export type Route = {
  path: string;
  component: string;
  params?: Record<string, string>;
};

export const routes: Route[] = [
  { path: '/', component: 'page-home' },
  { path: '/login/', component: 'page-login' },
  { path: '/verify/', component: 'page-verify' },
  { path: '/profile/', component: 'page-profile' },
  { path: '/dashboard/', component: 'page-dashboard' },
  { path: '/privacy/', component: 'page-privacy' },
  { path: '/terms/', component: 'page-terms' },
  { path: '/admin/', component: 'page-admin' },
];

/** Dynamic route patterns (order matters – checked after static routes). */
const dynamicPatterns: { pattern: RegExp; component: string; paramNames: string[] }[] = [];

export function matchRoute(pathname: string): Route | undefined {
  const normalized = pathname.endsWith('/') ? pathname : pathname + '/';

  /* static routes first */
  const staticMatch = routes.find((r) => r.path === normalized);
  if (staticMatch) return staticMatch;

  /* dynamic routes */
  for (const { pattern, component, paramNames } of dynamicPatterns) {
    const match = normalized.match(pattern);
    if (match) {
      const params: Record<string, string> = {};
      paramNames.forEach((name, i) => (params[name] = match[i + 1]));
      return { path: normalized, component, params };
    }
  }

  /* fallback */
  return routes.find((r) => r.path === '/');
}

export function navigate(path: string): void {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

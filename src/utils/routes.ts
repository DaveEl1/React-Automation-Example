export type View = 'home' | 'products' | 'forms' | 'ui-elements';

const VIEW_PATHS: Record<View, string> = {
  home: '/',
  products: '/products',
  forms: '/forms',
  'ui-elements': '/ui-elements',
};

export function pathForView(view: View): string {
  return VIEW_PATHS[view];
}

/** The section a path belongs to. Unknown paths open Home. */
export function viewForPath(path: string): View {
  const normalized = path.replace(/\/+$/, '') || '/';
  const match = (Object.keys(VIEW_PATHS) as View[]).find((view) => VIEW_PATHS[view] === normalized);
  return match ?? 'home';
}

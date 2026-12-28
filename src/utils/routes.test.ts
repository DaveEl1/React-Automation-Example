import { describe, expect, it } from 'vitest';
import { pathForView, viewForPath, type View } from './routes';

describe('routes', () => {
  it.each<[View, string]>([
    ['home', '/'],
    ['products', '/products'],
    ['forms', '/forms'],
    ['ui-elements', '/ui-elements'],
  ])('maps %s to %s and back', (view, path) => {
    expect(pathForView(view)).toBe(path);
    expect(viewForPath(path)).toBe(view);
  });

  it('ignores a trailing slash', () => {
    expect(viewForPath('/products/')).toBe('products');
  });

  it('opens Home for unknown paths', () => {
    expect(viewForPath('/nope')).toBe('home');
    expect(viewForPath('/products/42')).toBe('home');
  });
});

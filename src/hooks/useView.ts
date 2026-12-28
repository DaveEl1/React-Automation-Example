import { useCallback, useEffect, useState } from 'react';
import { pathForView, viewForPath, type View } from '../utils/routes';

/** The open section, kept in step with the URL so that links, reloads and Back/Forward work. */
export function useView(): [View, (view: View) => void] {
  const [view, setView] = useState<View>(() => viewForPath(window.location.pathname));

  useEffect(() => {
    const syncWithUrl = (): void => setView(viewForPath(window.location.pathname));
    window.addEventListener('popstate', syncWithUrl);
    return () => window.removeEventListener('popstate', syncWithUrl);
  }, []);

  const navigate = useCallback((nextView: View): void => {
    const path = pathForView(nextView);
    if (path !== window.location.pathname) {
      window.history.pushState(null, '', path);
    }
    setView(nextView);
  }, []);

  return [view, navigate];
}

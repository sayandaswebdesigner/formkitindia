import { renderToString } from 'react-dom/server';
import { App } from './App.tsx';
export { PORTAL_PRESETS, resolvePresetFromLocation } from './engines/portalPresets.ts';

export function render(pathname: string): string {
  return renderToString(<App initialPath={pathname} />);
}

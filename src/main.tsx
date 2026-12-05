import { APIProvider } from '@vis.gl/react-google-maps';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

// Google Maps Platform Case A (Demo Key) Tier 1 quota & auth failure handlers
if (typeof window !== 'undefined') {
  const win = window as unknown as {
    gm_authFailure?: () => void;
    __kaamGmpPatched?: boolean;
  };

  win.gm_authFailure = () => {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  };

  if (!win.__kaamGmpPatched) {
    win.__kaamGmpPatched = true;
    const origConsoleError = console.error.bind(console);
    console.error = (...args: unknown[]) => {
      try {
        const joined = args
          .map((a) => (typeof a === 'string' ? a : a instanceof Error ? a.message : ''))
          .join(' ');
        if (
          joined.includes('OverQuotaMapError') ||
          joined.includes('QuotaExceededError') ||
          joined.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      } catch {
        // Ignore error inspection issues
      }
      origConsoleError(...args);
    };
  }
}

const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    {mapsApiKey ? (
      <APIProvider apiKey={mapsApiKey} region="IN">
        <App />
      </APIProvider>
    ) : (
      <App />
    )}
  </ErrorBoundary>
);

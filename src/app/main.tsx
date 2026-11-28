import { ViteReactSSG } from 'vite-react-ssg';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import '../styles/index.css';
import '../styles/print.css';
import { routes } from './routes';

export const createRoot = ViteReactSSG({ routes, basename: import.meta.env.BASE_URL });

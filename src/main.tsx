import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-700.css';
import '@fontsource/atkinson-hyperlegible/latin-400-italic.css';
import '@fontsource-variable/bricolage-grotesque/wght.css';
import './ui/style.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { advance } from './engine/session';
import { initSpeech } from './media/speech';
import { initAuto } from './store/autofile';
import { store } from './store/store';
import { App } from './ui/app';
import { initUpdates } from './ui/update';

// A question answered just before the app closed is already saved, so continue after it.
const q = store.state.session; if (q && q.results.length > q.i && q.results.length < q.queue.length) store.update(advance);
initSpeech(); initUpdates(); void initAuto(); void navigator.storage?.persist?.().catch(() => false);
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);

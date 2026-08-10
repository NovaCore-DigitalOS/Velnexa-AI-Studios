// Polyfill window.fetch setter guard for getter-only environments
(function fixFetchSetter() {
  try {
    let proto: any = window;
    while (proto && !Object.prototype.hasOwnProperty.call(proto, 'fetch')) {
      proto = Object.getPrototypeOf(proto);
    }
    if (!proto) proto = window;
    const desc = Object.getOwnPropertyDescriptor(proto, 'fetch');
    if (desc && (desc.get || desc.writable === false) && !desc.set) {
      let currentFetch = window.fetch;
      Object.defineProperty(proto, 'fetch', {
        get() { return currentFetch; },
        set(val) { currentFetch = val; },
        configurable: true,
        enumerable: true
      });
    }
  } catch (e) {
    // Ignore
  }
})();

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

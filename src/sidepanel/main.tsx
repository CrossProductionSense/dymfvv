// free signals: https://194-242-56-10.sslip.io/m/gh
import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './App.css';
import { initDevPreviewIfNeeded } from './dev-preview';

initDevPreviewIfNeeded();

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

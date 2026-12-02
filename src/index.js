import React from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

const container = document.getElementById('app');
const root = createRoot(container);
root.render(
  <HelmetProvider>
    <App tab="home" />
  </HelmetProvider>
);

serviceWorkerRegistration.register();

window.snapSaveState = () => {
  document.querySelector("#app").setAttribute("data-server-rendered", "true");
};



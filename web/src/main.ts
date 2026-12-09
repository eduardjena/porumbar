import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { listenForInstall } from './app/core/install';
import { registerServiceWorker } from './app/core/offline';

// Oferta de instalare vine o singură dată, devreme: o prindem înainte de Angular.
listenForInstall();

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

// Service worker-ul de la început (nu doar la notificări): păstrează aplicația și datele pentru folosirea fără semnal.
registerServiceWorker();

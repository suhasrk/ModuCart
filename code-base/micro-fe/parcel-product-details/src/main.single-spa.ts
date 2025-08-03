import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .then(() => console.log('[Parcel] Angular bootstrapped'))
  .catch(err => console.error('[Parcel] Angular bootstrap failed', err));

// 👇 Still export the parcel
export * from './parcel/product-details.parcel';

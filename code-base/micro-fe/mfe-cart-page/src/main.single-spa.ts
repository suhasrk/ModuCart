import { NgZone } from '@angular/core';

import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { Router, NavigationStart } from '@angular/router';

import {
  singleSpaAngular,
  getSingleSpaExtraProviders,
} from 'single-spa-angular';

import { AppModule } from './app/app.module';
import { singleSpaPropsSubject } from './single-spa/single-spa-props';
import { APP_BASE_HREF } from '@angular/common';

const lifecycles = singleSpaAngular({
  bootstrapFunction: (singleSpaProps) => {
    console.log('[single-spa] Bootstrapping cart MFE...');
    singleSpaPropsSubject.next(singleSpaProps);

    const extraProviders = [
      ...getSingleSpaExtraProviders(),
      { provide: APP_BASE_HREF, useValue: '/cart' },
    ];
    return platformBrowserDynamic(extraProviders).bootstrapModule(AppModule);
  },
  template: '<app-root />',
  Router,
  NavigationStart,
  NgZone,
});

export const bootstrap = lifecycles.bootstrap;
export const mount = lifecycles.mount;
export const unmount = lifecycles.unmount;

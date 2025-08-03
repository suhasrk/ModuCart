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
    singleSpaPropsSubject.next(singleSpaProps);

    const extraProviders = [
      ...getSingleSpaExtraProviders(),
      { provide: APP_BASE_HREF, useValue: '/' },
    ];

    return platformBrowserDynamic(extraProviders).bootstrapModule(AppModule);
  },
  template: '<app-root />',
  Router,
  NavigationStart,
  NgZone,

  domElementGetter: () => {
    const el = document.getElementById('headerElement');
    if (!el) {
      throw new Error('Mount element #header not found');
    }
    return el;
  }
});

export const bootstrap = lifecycles.bootstrap;
export const mount = async (props  :any) => {
  await waitForElement('#headerElement');

  const mountFns = Array.isArray(lifecycles.mount)
    ? lifecycles.mount
    : [lifecycles.mount];

  for (const fn of mountFns) {
    await fn(props);
  }
};
export const unmount = lifecycles.unmount;

function waitForElement(selector: string): Promise<void> {
  return new Promise((resolve, reject) => {
    let attempts = 0;
    const maxAttempts = 20;
    const interval = setInterval(() => {
      const el = document.querySelector(selector);
      if (el) {
        clearInterval(interval);
        resolve();
      } else if (attempts >= maxAttempts) {
        clearInterval(interval);
        reject(new Error(`Element ${selector} not found after waiting.`));
      }
      attempts++;
    }, 100);
  });
}

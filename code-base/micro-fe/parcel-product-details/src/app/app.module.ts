import { NgModule, Injector, DoBootstrap } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ProductDetailsDialogComponent } from './components/product-details-dialog/product-details-dialog.component';

@NgModule({
  declarations: [ProductDetailsDialogComponent],
  imports: [BrowserModule,HttpClientModule,FormsModule],
})
export class AppModule implements DoBootstrap {
  constructor(private injector: Injector) {}

  ngDoBootstrap() {

    const el = createCustomElement(ProductDetailsDialogComponent, {
      injector: this.injector,
    });

    if (!customElements.get('product-details-dialog')) {
      customElements.define('product-details-dialog', el);
    }
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  selectedProducts : any[] = [];
  title = 'mfe-header';
  currentUrl: string = window.location.href;
  showLoginButton: boolean = true;
  token: string | null = localStorage.getItem('token');

  constructor() {
    if (this.currentUrl.includes('/login')) {
      this.showLoginButton = false;
    }
    window.addEventListener('addToCart', (event: any) => {
      this.selectedProducts.push({product : event.detail.product, quantity : event.detail.quantity});
    });
  }

  routeToCartMfe() {
    localStorage.setItem('selectedProducts', JSON.stringify(this.selectedProducts));
    window.location.href = '/cart';
  }

  authUser() {
    if (this.token) {
      localStorage.removeItem('token');
      window.location.href = '/';
    } else {
      window.location.href = '/login';
    }
  }
}
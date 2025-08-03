import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.scss'],
})
export class CartPageComponent implements OnInit {
  selectedProducts: any[] = [];
  showDialog = false;

  ngOnInit() {
    const stored = localStorage.getItem('selectedProducts');
    const products = stored ? JSON.parse(stored) : [];
    this.selectedProducts = products;
  }

  removeFromCart(index: number): void {
    this.selectedProducts.splice(index, 1);
  }

  get subtotal(): number {
    return this.selectedProducts.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    );
  }

  checkout() {
    this.showDialog = true;
  }

  dismissDialog() {
    this.showDialog = false;
    localStorage.removeItem('selectedProducts');
    this.selectedProducts = [];
    window.location.href = '/';
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListService } from '../../service/product-list.service';
import { CategoryFilterComponent } from '../category-filter/category-filter.component';
import { CurrencyConverterPipe } from '../../pipes/currency-converter.pipe';
import { mountRootParcel } from 'single-spa';
import { productDetailsParcel } from '@modu-cart/parcel-product-details';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, CurrencyConverterPipe, CategoryFilterComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {
  productList: any = [];
  renderedProductList: any = [];

  constructor(private productListService: ProductListService) {
    this.makeApiCall();
  }

  ngOnInit() {
    this.productListService.getSelectedCategory().subscribe({
      next: (category) => {
        if (category !== 'All') {
          this.renderedProductList = this.productList.filter(
            (product: any) => product.category === category
          );
        } else {
          this.renderedProductList = this.productList;
        }
      },
    });
  }

  makeApiCall() {
    this.productListService.fetchProducts().subscribe({
      next: (response) => {
        this.productList = response;
        this.renderedProductList = this.productList;
        const categories = this.productList.map(
          (product: any) => product.category as string
        );
        const uniqueCategories = [
          'All',
          ...Array.from(new Set<string>(categories)),
        ];
        this.productListService.setCategoryList(uniqueCategories);
      },
      error: (error) => {
        console.error('Error fetching products:', error);
      },
    });
  }

  onProductClick(product: any) {
    const container = document.getElementById(
      'product-details-dialog-container'
    );
    if (!container) {
      console.error('Container for product details dialog not found');
      return;
    }

    container.innerHTML = '';

    System.import('@modu-cart/parcel-product-details').then((module) => {
      const parcelConfig = module.productDetailsParcel;

      mountRootParcel(parcelConfig, {
        domElement: container,
        productId: product.id,
      });
    });
  }
}

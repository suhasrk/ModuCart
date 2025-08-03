import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ProductDetailsService } from '../../service/product-details.service';

@Component({
  selector: 'product-details-dialog',
  templateUrl: './product-details-dialog.component.html',
  styleUrls: ['./product-details-dialog.component.scss']
})
export class ProductDetailsDialogComponent implements OnInit {

  @Input() productId!: string;
  @Output() closeDialog = new EventEmitter<void>();
  selectedProduct: any;
  productCount = 1;
  showDialogInfo = false;

  constructor(private productDetailService : ProductDetailsService) { }

  ngOnInit() {
    this.makeApiCall();
  }

  onCloseDialog() {
    this.closeDialog.emit();
  }

  makeApiCall() {
    this.productDetailService.fetchProductDetails(this.productId).subscribe({
      next: (response) => {
        this.selectedProduct = response;
        this.showDialogInfo = true;
      },
      error: (error) => {
        console.error('Error fetching product details:', error);
      }
    });
  }

  onAddToCart() {
    const event = new CustomEvent('addToCart', {
      detail: {
        product : this.selectedProduct,
        quantity: this.productCount
      }
    });
    window.dispatchEvent(event);
  }

  adjustQuantityCount(increment: boolean) {
    if (increment) {
      this.productCount += 1;
    } else {
      if (this.productCount > 1) {
        this.productCount -= 1;
      }
    }
  }

}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListService } from '../../service/product-list.service';

@Component({
  selector: 'app-category-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-filter.component.html',
  styleUrls: ['./category-filter.component.scss']
})
export class CategoryFilterComponent implements OnInit {

  categoryList : string[] = [];
  selectedCategory: string = 'All';

  constructor( private productListService : ProductListService) {}

  ngOnInit() {
    this.productListService.getCategoryList().subscribe({
      next: (categories) => {
        this.categoryList = categories;
      }
    });
  }

  onCategoryClick(category: string) {
    this.selectedCategory = category;
    this.productListService.setSelectedCategory(category);
  }

}

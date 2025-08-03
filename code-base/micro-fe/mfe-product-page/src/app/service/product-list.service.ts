import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environments';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ProductListService {

    private categoryList = new BehaviorSubject<string[]>([]);
    private selectedCategory = new BehaviorSubject<string>('All');

    constructor( private http : HttpClient) {}

    fetchProducts() {
        return this.http.get(environment.baseApiUrl + environment.productUrl);
    }

    setCategoryList(categories: string[]) {
        this.categoryList.next(categories);
    }

    getCategoryList() {
        return this.categoryList.asObservable();
    }

    setSelectedCategory(category: string) {
        this.selectedCategory.next(category);
    }

    getSelectedCategory() {
        return this.selectedCategory.asObservable();
    }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../environments/environments';

@Injectable({
  providedIn: 'root'
})

export class ProductDetailsService {

    constructor( private http : HttpClient) {}

    fetchProductDetails(productId: string) {
        const productUrl = `${environment.baseApiUrl}/${environment.productUrl}/${productId}`;
        return this.http.get(productUrl);
    }

}
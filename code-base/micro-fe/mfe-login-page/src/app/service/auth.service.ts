import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class AuthService {
    constructor(private http: HttpClient) {}
    
    login(username: string, password: string) {
        const loginData = { username, password };
        return this.http.post('https://fakestoreapi.com/auth/login', loginData);
    }
}
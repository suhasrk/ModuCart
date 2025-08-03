import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AuthService } from 'src/app/service/auth.service';
import { ReactiveFormsModule } from '@angular/forms';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent {
  showLoginError: boolean = false;
  loginForm: FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  constructor(private authService : AuthService) {}

  onSubmit() {
    if (this.loginForm.valid) {
      this.makeApiCall(this.loginForm.value);
    }
  }

  makeApiCall(formData: any) {
    this.authService.login(formData.username, formData.password).subscribe({
      next: (response : any) => {
        window.localStorage.setItem('token', response?.token);
        window.location.href = '/';
      },
      error: (error) => {
        console.error('Login failed:', error);
        this.loginForm.reset();
        this.showLoginError = true;
      }
    });
  }
}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';
  showPassword = false;
  errorMessage = '';

  constructor(private router: Router) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  login() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!this.email || !this.password) {
      this.errorMessage = 'All fields are required';
      return;
    }

    if (this.email === user.email && this.password === user.password) {
      this.errorMessage = '';
      alert('Login successful 🎉');

      // ✅ Navigate to dashboard
      this.router.navigate(['/dashboard']);

    } else {
      this.errorMessage = 'Invalid email or password';
    }
  }
}

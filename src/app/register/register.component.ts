import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {

  user = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    gender: '',
    agree: false
  };

  captchaText = '';
  captchaInput = '';

  ngOnInit() {
    this.generateCaptcha();
  }

  generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    this.captchaText = '';
    for (let i = 0; i < 5; i++) {
      this.captchaText += chars[Math.floor(Math.random() * chars.length)];
    }
  }

  register() {
    if (!this.user.agree) {
      alert('Please accept Terms & Conditions');
      return;
    }

    if (this.user.password !== this.user.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (this.captchaInput !== this.captchaText) {
      alert('Invalid Captcha');
      this.generateCaptcha();
      this.captchaInput = '';
      return;
    }

    alert('Registration Successful');
  }
}

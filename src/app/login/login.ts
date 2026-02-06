import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.scss',
  imports: [ReactiveFormsModule],
})
export class Login {
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  authGroup = new FormGroup({
    login: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });

  handleSubmit() {
    const login = this.authGroup.value.login;
    const password = this.authGroup.value.password;

    if (!login || !password) {
      return;
    }

    const success = this.authService.login({ login, password });

    if (success) {
      const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
      this.router.navigate([returnUrl]);
    } else {
      this.authGroup.setErrors({ invalidCredentials: 'Неверный логин или пароль' });
    }
  }
}

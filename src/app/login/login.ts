import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.scss',
  imports: [ReactiveFormsModule],
})
export class Login {
  authGroup = new FormGroup({
    login: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });

  handleSubmit() {
    const log = this.authGroup.value.login;
    const pass = this.authGroup.value.password;
    if (log !== 'admin' || pass !== 'password') {
      this.authGroup.setErrors({ invalidCredentials: 'Неверный логин или пароль' });
    }

    console.log(this.authGroup);
  }
}

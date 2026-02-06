import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-very-fat-page',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './very-fat-page.html',
  styleUrl: './very-fat-page.scss',
})
export class VeryFatPage {
  messages = signal<string[]>([]);

  fieldValue = new FormGroup({
    value: new FormControl(null, Validators.required),
  });

  handleSubmit() {
    const value = this.fieldValue.value.value;

    if (!value) {
      return;
    }

    if (value % 2 === 0) {
      this.fieldValue.setErrors({ invalidCredentials: 'Четное значение' });
      return;
    }

    const inverted = String(value).split('').reverse().join('');
    this.messages.update((list) => [...list, `${value} → ${inverted}`]);
    this.fieldValue.reset();
  }
}

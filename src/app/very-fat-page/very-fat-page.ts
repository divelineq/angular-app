import { CommonModule } from '@angular/common';
import { Component, effect, signal } from '@angular/core';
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

  constructor() {
    const saved = localStorage.getItem('veryFatPageMessages');

    if (saved) {
      this.messages.set(JSON.parse(saved));
    }

    effect(() => {
      localStorage.setItem('veryFatPageMessages', JSON.stringify(this.messages()));
    });
  }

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

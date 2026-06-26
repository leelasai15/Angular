import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-input-types-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './input-types-form.html',
  styleUrl: './input-types-form.css',
})
export class InputTypesForm implements OnInit {
  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.group({
      textInput: ['', Validators.required],
      emailInput: ['', [Validators.required, Validators.email]],
      passwordInput: ['', [Validators.required, Validators.minLength(6)]],
      numberInput: ['', Validators.required],
      dateInput: ['', Validators.required],
      urlInput: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
      telephoneInput: ['', Validators.pattern(/^\d{10,}$/)],
      checkboxInput: false,
      radioInput: '',
      selectInput: '',
      textareaInput: ['', Validators.required],
      fileInput: '',
    });
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Form Value:', this.form.value);
      alert('Form submitted successfully! Check console for values.');
    } else {
      alert('Please fill in all required fields correctly.');
    }
  }

  resetForm() {
    this.form.reset();
  }
}

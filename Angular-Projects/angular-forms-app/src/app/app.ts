import { Component } from '@angular/core';
import { InputTypesForm } from './components/input-types-form/input-types-form';

@Component({
  selector: 'app-root',
  imports: [InputTypesForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}

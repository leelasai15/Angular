import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputTypesForm } from './input-types-form';

describe('InputTypesForm', () => {
  let component: InputTypesForm;
  let fixture: ComponentFixture<InputTypesForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputTypesForm],
    }).compileComponents();

    fixture = TestBed.createComponent(InputTypesForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

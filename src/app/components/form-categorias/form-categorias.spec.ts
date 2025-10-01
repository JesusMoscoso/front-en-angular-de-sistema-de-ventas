import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCategorias } from './form-categorias';

describe('FormCategorias', () => {
  let component: FormCategorias;
  let fixture: ComponentFixture<FormCategorias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCategorias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCategorias);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

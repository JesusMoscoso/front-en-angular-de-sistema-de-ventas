import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Facturar } from './facturar';

describe('Facturar', () => {
  let component: Facturar;
  let fixture: ComponentFixture<Facturar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Facturar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Facturar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

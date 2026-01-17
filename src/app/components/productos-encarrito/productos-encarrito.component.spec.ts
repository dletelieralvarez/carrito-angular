import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductosEncarritoComponent } from './productos-encarrito.component';

describe('ProductosEncarritoComponent', () => {
  let component: ProductosEncarritoComponent;
  let fixture: ComponentFixture<ProductosEncarritoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProductosEncarritoComponent]
    });
    fixture = TestBed.createComponent(ProductosEncarritoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

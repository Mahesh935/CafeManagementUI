import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillViewProductsComponent } from './bill-view-products.component';

describe('BillViewProductsComponent', () => {
  let component: BillViewProductsComponent;
  let fixture: ComponentFixture<BillViewProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillViewProductsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BillViewProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

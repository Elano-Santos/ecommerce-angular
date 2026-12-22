import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Products } from './products';

describe('Products', () => {
  let component: Products;
  let fixture: ComponentFixture<Products>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Products],
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a card for each product', () => {
    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('app-product-card');
    const names = Array.from(fixture.nativeElement.querySelectorAll('h2')).map(
      (heading: Element) => heading.textContent?.trim(),
    );

    expect(cards).toHaveLength(component.products.length);
    expect(names).toEqual(component.products.map((product) => product.name));
  });
});

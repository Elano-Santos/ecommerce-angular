import { Component, Input, Output } from '@angular/core';
import { Product } from '../../models/product';
import { CurrencyPipe } from '@angular/common'; 
import { EventEmitter } from '@angular/core';


@Component({
  imports: [CurrencyPipe],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {

  @Input({ required: true }) product!: Product;

  @Output() addToCart = new EventEmitter<Product>();
  @Output() addToFavorites = new EventEmitter<Product>();

  handleAddToCart(): void {
    this.addToCart.emit(this.product);
  }

  handleAddToFavorites(): void {
    this.addToFavorites.emit(this.product);
  }
}

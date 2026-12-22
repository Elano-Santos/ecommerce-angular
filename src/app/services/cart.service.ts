import { Injectable } from '@angular/core';
import { Product } from "../models/product";

@Injectable({
  providedIn: "root",
})
export class CartService {
  private cartProducts: Product[] = [];

  getCartProducts(): Product[] {
    return this.cartProducts;
  }

  addToCart(product: Product): void {
    this.cartProducts.push(product);
  }

  removeFromCart(productId: number): void {
    this.cartProducts = this.cartProducts.filter(product => product.id !== productId);
  }


}


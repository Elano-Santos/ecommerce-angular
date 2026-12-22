import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';
import { CurrencyPipe } from '@angular/common';


@Component({
  imports: [CurrencyPipe],
  selector: 'app-cart',
  styleUrl: './cart.css',
  templateUrl: './cart.html', 
})
export class Cart { 
  private cartService = inject(CartService);

  handleRemoveFromCart(productId: number): void {
    this.cartService.removeFromCart(productId);
    console.log('Produto removido do carrinho')
  }

  getCartProducts(): Product[] {
    return this.cartService.getCartProducts();
  }

 }






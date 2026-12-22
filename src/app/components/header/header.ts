import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { FavoriteService } from '../../services/favorite.service';

@Component({
  imports: [RouterLink,],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private cartService = inject(CartService);
  private favoriteService = inject(FavoriteService);


  getCartCounter(): number {
    return this.cartService.getCartProducts().length;
  }

  getFavoritesCounter(): number {
    return this.favoriteService.getFavoriteProducts().length;
  }
}

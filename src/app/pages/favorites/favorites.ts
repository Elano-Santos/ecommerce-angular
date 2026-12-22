import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { CurrencyPipe } from '@angular/common';
import { FavoriteService } from '../../services/favorite.service';
import { inject } from '@angular/core';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-favorites',
  styleUrl: './favorites.css',
  templateUrl: './favorites.html',
})
export class Favorites {
  private favoriteService = inject(FavoriteService);

  handleRemoveFromFavorites(productId: number): void {
    this.favoriteService.removeFromFavorites(productId);
    console.log('Produto removido dos favoritos', productId);
  }

  getFavoriteProducts(): Product[] {
    return this.favoriteService.getFavoriteProducts();
  }
}

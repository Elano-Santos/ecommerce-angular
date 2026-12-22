import { Injectable } from '@angular/core';
import { Product } from "../models/product";

@Injectable({
    providedIn: "root",
})
export class FavoriteService {
    private favoriteProducts: Product[] = [];

    getFavoriteProducts(): Product[] {
        return this.favoriteProducts;
    }

    addToFavorites(product: Product): void {
        this.favoriteProducts.push(product);
    }

    removeFromFavorites(productId: number): void {
        this.favoriteProducts = this.favoriteProducts.filter(product => product.id !== productId);
    }
}
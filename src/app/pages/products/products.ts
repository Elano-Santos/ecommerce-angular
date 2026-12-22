import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductCard } from '../../components/product-card/product-card';
import { CartService } from '../../services/cart.service';
import { inject } from '@angular/core';
import { FavoriteService } from '../../services/favorite.service';

@Component({
  imports: [ProductCard],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  private cartService = inject(CartService);
  private favoriteService = inject(FavoriteService);

  handleAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    console.log('Produto adicionado ao carrinho', product);
  }
  
  handleAddToFavorites(product: Product): void {
    this.favoriteService.addToFavorites(product);
    console.log('Produto adicionado aos favoritos', product);
  }
  

  products: Product[] = [
    {
      id: 1,
      name: 'Product 1',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 1',
      price: 10.99,
    },
    {
      id: 2,
      name: 'Product 2',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 2',
      price: 19.99,
    },
    {
      id: 3,
      name: 'Product 3',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 3',
      price: 5.99,
    },
    {
      id: 4,
      name: 'Product 4',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 4',
      price: 29.99,
    },
    {
      id: 5,
      name: 'Product 5',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 5',
      price: 39.99,
    },
    {
      id: 6,
      name: 'Product 6',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 6',
      price: 49.99,
    },
    {
      id: 7,
      name: 'Product 7',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 7',
      price: 59.99,
    },
    {
      id: 8,
      name: 'Product 8',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 8',
      price: 69.99,
    },
    {
      id: 9,
      name: 'Product 9',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 9',
      price: 79.99,
    },
    {
      id: 10,
      name: 'Product 10',
      image: 'https://via.placeholder.com/150',
      description: 'Description for Product 10',
      price: 89.99,
    },
  ];

}



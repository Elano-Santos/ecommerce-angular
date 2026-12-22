import { Routes } from '@angular/router';
import { Products } from './pages/products/products';
import { Cart } from './pages/cart/cart';
import { Favorites } from './pages/favorites/favorites';


export const routes: Routes = [
    { path: 'produtos', component: Products },
    { path: 'carrinho', component: Cart },
    { path: 'favoritos', component: Favorites },
    { path: '', redirectTo: '/produtos', pathMatch: 'full' }

];

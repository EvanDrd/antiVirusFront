import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Antivirus } from './antivirus.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: Antivirus[] = [];
  private cartSubject = new BehaviorSubject<Antivirus[]>([]);

  cart$ = this.cartSubject.asObservable();

  // Ajouter un antivirus au panier
  addToCart(antivirus: Antivirus) {
    this.cart.push(antivirus);
    this.cartSubject.next([...this.cart]); // Émettre une copie pour éviter les effets de bord
  }

  // Obtenir le panier
  getCart() {
    return this.cart$;
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
    this.cartSubject.next([...this.cart]); // Émettre une copie pour mise à jour Angular
  }


  // Vider le panier
  clearCart() {
    this.cart = [];
    this.cartSubject.next([...this.cart]);
  }
}

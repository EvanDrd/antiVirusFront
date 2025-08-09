import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Antivirus } from '../../services/antivirus.service';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http'; // Ajouté
import { Router } from '@angular/router';
import {PaymentService} from '../../services/payment.service'; // (optionnel si tu veux rediriger après paiement)

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cart: Antivirus[] = [];

  constructor(
    private cartService: CartService,
    private http: HttpClient,
    private router: Router,
    private paymentService: PaymentService
  ) {}

  ngOnInit() {
    this.cartService.getCart().subscribe(cart => {
      this.cart = cart;
    });
  }

  getTotalPrice(): number {
    return this.cart.reduce((total, antivirus) => total + antivirus.price, 0);
  }

  pay() {
    if (this.cart.length === 0) {
      alert("Votre panier est vide !");
      return;
    }

    const total = this.getTotalPrice();

    this.paymentService.createCheckoutSession(total).subscribe({
      next: async (response) => {
        if (response && response.id) {
          await this.paymentService.redirectToCheckout(response.id);
        } else {
          alert("Erreur : ID de session non reçu !");
        }
      },
      error: (err) => {
        alert("Erreur lors du paiement : " + err.message);
      }
    });
  }

  removeFromCart(index: number) {
    this.cartService.removeFromCart(index);
  }

  clearCart() {
    this.cartService.clearCart();
  }
}

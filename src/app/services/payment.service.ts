import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { loadStripe } from '@stripe/stripe-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  constructor(private http: HttpClient) {}

  createCheckoutSession(amount: number) {
    return this.http.post<any>('http://localhost:8080/api/payment/create-checkout-session', { amount });
  }

  async redirectToCheckout(sessionId: string) {
    const stripe = await loadStripe(environment.stripePublicKey);
    if (!stripe) {
      alert('Stripe n’a pas pu être initialisé.');
      return;
    }

    const result = await stripe.redirectToCheckout({ sessionId });

    if (result.error) {
      alert('Erreur de redirection : ' + result.error.message);
    }
  }
}

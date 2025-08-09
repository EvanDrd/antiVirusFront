import { Routes } from '@angular/router';
import { AntivirusListComponent } from './components/antivirus-list/antivirus-list.component';
import { CartComponent } from './components/cart/cart.component';
import {HomeComponent} from './components/home/home.component';
import {PaymentCancelComponent} from './components/payment-cancel/payment-cancel.component';
import {PaymentSuccessComponent} from './components/payment-success/payment-success.component'; // Import du panier

export const routes: Routes = [
  { path: 'accueil', component: HomeComponent },
  { path: 'offres', component: AntivirusListComponent }, // Page liste des antivirus
  { path: 'panier', component: CartComponent }, // Page du panier
  { path: 'payment-success', component: PaymentSuccessComponent },
  { path: 'payment-cancel', component: PaymentCancelComponent },
  { path: '', redirectTo: '/accueil', pathMatch: 'full' } // Redirection vers /antivirus par défaut
];

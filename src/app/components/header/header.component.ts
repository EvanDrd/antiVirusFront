import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIcon } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { MatAnchor } from '@angular/material/button';

@Component({
  selector: 'app-header',
  imports: [
    MatToolbar,
    MatIcon,
    RouterModule,
    CommonModule,
    MatAnchor
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  cartItemCount: number = 0;
  isSidenavOpen: boolean = false;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartService.cart$.subscribe(cart => {
      this.cartItemCount = cart.length;
    });
  }

  toggleSidebar() {
    this.isSidenavOpen = !this.isSidenavOpen;
    console.log("Toggle Sidebar - isSidenavOpen:", this.isSidenavOpen);
    const sidenav = document.querySelector('.sidenav') as HTMLElement;
    if (sidenav) {
      sidenav.classList.toggle('open', this.isSidenavOpen);
    }
  }

  closeSidebar() {
    this.isSidenavOpen = false;
    console.log("Close Sidebar - isSidenavOpen:", this.isSidenavOpen);
    const sidenav = document.querySelector('.sidenav') as HTMLElement;
    if (sidenav) {
      sidenav.classList.remove('open');
    }
  }
}

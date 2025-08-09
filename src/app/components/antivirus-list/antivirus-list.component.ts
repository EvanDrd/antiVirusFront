import { Component, OnInit } from '@angular/core';
import { Antivirus, AntivirusService } from '../../services/antivirus.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-antivirus-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './antivirus-list.component.html',
  styleUrls: ['./antivirus-list.component.css']
})
export class AntivirusListComponent implements OnInit {
  antivirusList: Antivirus[] = [];

  // Ajoute `private antivirusService: AntivirusService` dans le constructeur
  constructor(private antivirusService: AntivirusService, private http: HttpClient, private cartService: CartService) {}

  ngOnInit() {
    this.loadAntivirus();
  }

  loadAntivirus() {
    this.antivirusService.getAll().subscribe(data => {
      this.antivirusList = data;
      console.log(this.antivirusList); // Vérifie que la liste est bien récupérée
    });
  }

  addToCart(antivirus: any) {
    this.cartService.addToCart(antivirus);
    alert(`${antivirus.name} ajouté au panier !`);
  }


}

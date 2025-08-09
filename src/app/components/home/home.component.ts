import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [CommonModule, MatIconModule, RouterLink]
})
export class HomeComponent {
  statistics = [
    { icon: 'groups', label: '+1 million', description: 'd’utilisateurs protégés' },
    { icon: 'security', label: '98%', description: 'des menaces détectées en temps réel' },
    { icon: 'thumb_up', label: '95%', description: 'de satisfaction client' },
    { icon: 'shield', label: '500 000', description: 'cyberattaques bloquées chaque jour' }
  ];

  testimonials = [
    { name: 'Lucas M.', text: "Depuis que j’ai installé Anti-Virus Project, mon PC est ultra sécurisé. Plus aucun malware !" },
    { name: 'Sophie D.', text: "J’ai choisi la version Premium et le VPN intégré est un vrai plus !" },
    { name: 'Karim L.', text: "Rapide, efficace et surtout simple d’utilisation. Je recommande à 100% !" }
  ];
}

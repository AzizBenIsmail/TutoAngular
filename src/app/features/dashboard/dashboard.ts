import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  readonly stats = signal([
    { label: 'Modules d’apprentissage', value: '70+', detail: 'Répartis sur 7 niveaux' },
    { label: 'Exemples interactifs', value: 'En cours', detail: 'Démonstrations en direct' },
    { label: 'Progression globale', value: '12%', detail: '1 niveau sur 7' },
  ]);
}

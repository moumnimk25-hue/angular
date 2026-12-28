import {
  Component,
  inject,
  signal,
  computed
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Produit } from '../produit.model';
import { ProduitCard } from '../produit-card/produit-card';
import { PanierService } from '../panier.service';

@Component({
  selector: 'app-catalogue',
  imports: [
    FormsModule,
    CurrencyPipe,
    RouterLink,
    ProduitCard
  ],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class Catalogue {

  panier = inject(PanierService);

  query = signal('');
  categorie = signal('all');

  produits = signal<Produit[]>([
    {
      id: 1,
      nom: 'Casque Studio',
      description: 'Un son immersif pour votre quotidien.',
      prix: 599,
      categorie: 'Audio',
      image: '🎧',
      disponible: true
    },
    {
      id: 2,
      nom: 'Clavier Essential',
      description: 'Un clavier élégant et confortable.',
      prix: 349,
      categorie: 'Accessoires',
      image: '⌨️',
      disponible: true
    },
    {
      id: 3,
      nom: 'Souris Flow',
      description: 'Précision et liberté de mouvement.',
      prix: 199,
      categorie: 'Accessoires',
      image: '🖱️',
      disponible: true
    },
    {
      id: 4,
      nom: 'Montre Horizon',
      description: 'Votre activité à portée de main.',
      prix: 899,
      categorie: 'Connecté',
      image: '⌚',
      disponible: true
    },
    {
      id: 5,
      nom: 'Enceinte Nomad',
      description: 'Emportez votre musique partout.',
      prix: 449,
      categorie: 'Audio',
      image: '🔊',
      disponible: true
    },
    {
      id: 6,
      nom: 'Caméra Vision',
      description: 'Une image nette pour vos réunions.',
      prix: 399,
      categorie: 'Accessoires',
      image: '📷',
      disponible: false
    }
  ]);

  produitsFiltres = computed(() => {

    const q = this.query().toLowerCase();
    const c = this.categorie();

    return this.produits().filter(p =>
      p.nom.toLowerCase().includes(q) &&
      (c === 'all' || p.categorie === c)
    );
  });

  ajouterAuPanier(produit: Produit) {
    this.panier.ajouter(produit);
  }
}

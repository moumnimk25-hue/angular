import {
  Component,
  inject,
  signal,
  computed,
  OnInit
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  CurrencyPipe,
  TitleCasePipe
} from '@angular/common';

import { ApiProduit } from '../api-produit.model';
import { ApiProduitService } from '../api-produit.service';

@Component({
  selector: 'app-api-explorer',
  imports: [
    FormsModule,
    CurrencyPipe,
    TitleCasePipe
  ],
  templateUrl: './api-explorer.html',
  styleUrl: './api-explorer.css'
})
export class ApiExplorer implements OnInit {

  apiService = inject(ApiProduitService);

  produits = signal<ApiProduit[]>([]);

  loading = signal(false);

  error = signal('');

  query = signal('');

  count = computed(() => this.produits().length);

  produitsFiltres = computed(() => {

    const recherche = this.query().toLowerCase();

    return this.produits().filter(produit =>
      produit.title.toLowerCase().includes(recherche) ||
      produit.category.toLowerCase().includes(recherche)
    );

  });

  ngOnInit() {
    this.chargerProduits();
  }

  chargerProduits() {

    this.loading.set(true);
    this.error.set('');

    this.apiService.getProduits().subscribe({

      next: (response) => {

        this.produits.set(response.products);
        this.loading.set(false);

      },

      error: () => {

        this.error.set(
          'Impossible de récupérer les produits. Vérifiez votre connexion.'
        );

        this.loading.set(false);

      }

    });

  }

}

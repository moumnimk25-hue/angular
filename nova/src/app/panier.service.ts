import {
  Injectable,
  signal,
  computed
} from '@angular/core';

import { Produit } from './produit.model';

interface LignePanier {
  produit: Produit;
  quantite: number;
}

@Injectable({
  providedIn: 'root'
})
export class PanierService {

  private state = signal<LignePanier[]>([]);

  readonly lignes = this.state.asReadonly();

  nombreArticles = computed(() =>
    this.lignes().reduce(
      (total, ligne) => total + ligne.quantite, 0
    )
  );

  total = computed(() =>
    this.lignes().reduce(
      (total, ligne) =>
        total + ligne.produit.prix * ligne.quantite, 0
    )
  );

  ajouter(produit: Produit) {

    if (!produit.disponible) return;

    const existe = this.lignes().find(
      l => l.produit.id === produit.id
    );

    if (existe) {

      this.state.update(items =>
        items.map(l =>
          l.produit.id === produit.id
            ? { ...l, quantite: l.quantite + 1 }
            : l
        )
      );

    } else {

      this.state.update(items => [
        ...items,
        { produit: produit, quantite: 1 }
      ]);

    }
  }

  diminuer(id: number) {
    this.state.update(items =>
      items.map(l =>
        l.produit.id === id
          ? { ...l, quantite: l.quantite - 1 }
          : l
      ).filter(l => l.quantite > 0)
    );
  }

  supprimer(id: number) {
    this.state.update(items =>
      items.filter(l => l.produit.id !== id)
    );
  }

  vider() {
    this.state.set([]);
  }
}

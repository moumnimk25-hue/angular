import {
  Component,
  input,
  output
} from '@angular/core';

import { CurrencyPipe } from '@angular/common';
import { Produit } from '../produit.model';

@Component({
  selector: 'app-produit-card',
  imports: [CurrencyPipe],
  templateUrl: './produit-card.html',
  styleUrl: './produit-card.css'
})
export class ProduitCard {

  produit = input.required<Produit>();

  ajout = output<Produit>();

  ajouter() {
    this.ajout.emit(this.produit());
  }
}

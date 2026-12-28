import {
  Component,
  inject,
  signal
} from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PanierService } from '../panier.service';

@Component({
  selector: 'app-commande',
  imports: [
    ReactiveFormsModule,
    CurrencyPipe,
    RouterLink
  ],
  templateUrl: './commande.html',
  styleUrl: './commande.css'
})
export class Commande {

  panier = inject(PanierService);

  confirmation = signal(false);
  client = signal('');
  montant = signal(0);

  form = new FormGroup({

    nom: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(2)
      ]
    }),

    prenom: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(2)
      ]
    }),

    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email
      ]
    }),

    telephone: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern('^0[5-7][0-9]{8}$')
      ]
    }),

    ville: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    adresse: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(5)
      ]
    }),

    paiement: new FormControl('livraison', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    conditions: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue]
    })

  });

  save() {

    if (this.form.invalid ||
      this.panier.nombreArticles() === 0) return;

    const value = this.form.getRawValue();

    this.client.set(value.prenom + ' ' + value.nom);
    this.montant.set(this.panier.total());

    this.confirmation.set(true);

    this.panier.vider();
    this.form.reset();
  }
}

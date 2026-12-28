import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from './api-produit.model';

@Injectable({
  providedIn: 'root'
})
export class ApiProduitService {

  private http = inject(HttpClient);

  private url = 'https://dummyjson.com/products?limit=12';

  getProduits() {
    return this.http.get<ApiResponse>(this.url);
  }

}

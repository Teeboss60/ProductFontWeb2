import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Product {
  id?: number;
  barcode: string;
  name: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private api = 'https://localhost:44388/api/Products';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.api);
  }

  checkBarcode(code: string): Observable<Product> {
    return this.http.get<Product>(`${this.api}/barcode/${code}`);
  }

  add(p: Product): Observable<Product> {
    return this.http.post<Product>(this.api, p);
  }
}

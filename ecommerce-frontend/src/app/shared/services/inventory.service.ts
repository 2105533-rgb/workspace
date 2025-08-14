import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private apiUrl = `${environment.apiUrl}/inventory`;

  constructor(private http: HttpClient) { }

  getInventory(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  updateInventory(productId: string, quantity: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${productId}`, { quantity });
  }

  notifyLowStock(productId: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/notify-low-stock`, { productId });
  }
}
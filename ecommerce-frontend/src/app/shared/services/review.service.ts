import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private apiUrl = `${environment.apiUrl}/reviews`;

  constructor(private http: HttpClient) { }

  submitReview(productId: string, reviewData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/submit/${productId}`, reviewData);
  }

  getReviews(productId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/product/${productId}`);
  }

  moderateReview(reviewId: string, action: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/moderate/${reviewId}`, { action });
  }
}
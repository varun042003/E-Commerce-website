import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../app.config';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartCountSubject = new BehaviorSubject<number>(0);
  public cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadCartCount();
  }

  private headers(): any {
    const token = localStorage.getItem('token');
    return token ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) } : {};
  }

  loadCartCount(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.getCart().subscribe({
        next: (cart) => {
          const count = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
          this.cartCountSubject.next(count);
        },
        error: () => this.cartCountSubject.next(0)
      });
    } else {
      this.cartCountSubject.next(0);
    }
  }

  getCart(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/cart`, this.headers());
  }

  addToCart(productId: string, quantity = 1): Observable<any> {
    return this.http.post(`${environment.apiUrl}/cart/add`, { productId, quantity }, this.headers()).pipe(
      tap(() => this.loadCartCount())
    );
  }

  removeFromCart(productId: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/cart/remove/${productId}`, this.headers()).pipe(
      tap(() => this.loadCartCount())
    );
  }
}

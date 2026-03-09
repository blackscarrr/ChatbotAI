import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { 
  Order, 
  OrderListResult, 
  Cart, 
  AddToCartRequest, 
  UpdateCartItemRequest,
  CheckoutRequest,
  CheckoutResponse,
  RefundRequest,
  TicketDelivery
} from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  // Cart Operations
  getCart(): Observable<Cart> {
    return this.http.get<Cart>(`${this.apiUrl}/cart`);
  }

  addToCart(data: AddToCartRequest): Observable<Cart> {
    return this.http.post<Cart>(`${this.apiUrl}/cart`, data);
  }

  updateCartItem(itemId: string, data: UpdateCartItemRequest): Observable<Cart> {
    return this.http.put<Cart>(`${this.apiUrl}/cart/${itemId}`, data);
  }

  removeFromCart(itemId: string): Observable<Cart> {
    return this.http.delete<Cart>(`${this.apiUrl}/cart/${itemId}`);
  }

  clearCart(): Observable<Cart> {
    return this.http.post<Cart>(`${this.apiUrl}/cart/clear`, {});
  }

  // Checkout
  checkout(data: CheckoutRequest): Observable<CheckoutResponse> {
    return this.http.post<CheckoutResponse>(`${this.apiUrl}/checkout`, data);
  }

  // Orders
  getOrders(params?: { status?: string; page?: number; page_size?: number }): Observable<OrderListResult> {
    let httpParams = new HttpParams();
    if (params?.status) httpParams = httpParams.set('status', params.status);
    if (params?.page) httpParams = httpParams.set('page', params.page.toString());
    if (params?.page_size) httpParams = httpParams.set('page_size', params.page_size.toString());
    
    return this.http.get<OrderListResult>(`${this.apiUrl}/orders`, { params: httpParams });
  }

  getOrder(id: string): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/orders/${id}`);
  }

  getOrderTickets(id: string): Observable<TicketDelivery[]> {
    return this.http.get<TicketDelivery[]>(`${this.apiUrl}/orders/${id}/tickets`);
  }

  requestRefund(id: string, data: RefundRequest): Observable<Order> {
    return this.http.post<Order>(`${this.apiUrl}/orders/${id}/refund`, data);
  }

  // Seller Orders
  getSellerOrders(params?: { status?: string; page?: number; page_size?: number }): Observable<OrderListResult> {
    let httpParams = new HttpParams();
    if (params?.status) httpParams = httpParams.set('status', params.status);
    if (params?.page) httpParams = httpParams.set('page', params.page.toString());
    if (params?.page_size) httpParams = httpParams.set('page_size', params.page_size.toString());
    
    return this.http.get<OrderListResult>(`${this.apiUrl}/sellers/me/orders`, { params: httpParams });
  }
}
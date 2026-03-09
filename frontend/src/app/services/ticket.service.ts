import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { 
  Ticket, 
  TicketSearchParams, 
  TicketSearchResult, 
  TicketDetail,
  CreateTicketRequest,
  UpdateTicketRequest 
} from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private apiUrl = `${environment.apiUrl}/tickets`;

  constructor(private http: HttpClient) {}

  searchTickets(params: TicketSearchParams): Observable<TicketSearchResult> {
    let httpParams = new HttpParams();
    
    if (params.query) httpParams = httpParams.set('q', params.query);
    if (params.category) httpParams = httpParams.set('category', params.category);
    if (params.min_price !== undefined) httpParams = httpParams.set('min_price', params.min_price.toString());
    if (params.max_price !== undefined) httpParams = httpParams.set('max_price', params.max_price.toString());
    if (params.location) httpParams = httpParams.set('location', params.location);
    if (params.start_date) httpParams = httpParams.set('start_date', params.start_date);
    if (params.end_date) httpParams = httpParams.set('end_date', params.end_date);
    if (params.seller_id) httpParams = httpParams.set('seller_id', params.seller_id);
    if (params.status) httpParams = httpParams.set('status', params.status);
    if (params.sort_by) httpParams = httpParams.set('sort_by', params.sort_by);
    if (params.page) httpParams = httpParams.set('page', params.page.toString());
    if (params.page_size) httpParams = httpParams.set('page_size', params.page_size.toString());

    return this.http.get<TicketSearchResult>(this.apiUrl, { params: httpParams });
  }

  getTicket(id: string): Observable<TicketDetail> {
    return this.http.get<TicketDetail>(`${this.apiUrl}/${id}`);
  }

  createTicket(data: CreateTicketRequest): Observable<Ticket> {
    return this.http.post<Ticket>(this.apiUrl, data);
  }

  updateTicket(id: string, data: UpdateTicketRequest): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/${id}`, data);
  }

  deleteTicket(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  uploadImages(id: string, files: File[]): Observable<{ images: { id: string; url: string }[] }> {
    const formData = new FormData();
    files.forEach(file => formData.append('images', file));
    return this.http.post<{ images: { id: string; url: string }[] }>(`${this.apiUrl}/${id}/images`, formData);
  }

  deleteImage(id: string, imageId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}/images/${imageId}`);
  }

  submitForApproval(id: string): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.apiUrl}/${id}/submit`, {});
  }

  getMyTickets(params?: { status?: string; page?: number; page_size?: number }): Observable<TicketSearchResult> {
    let httpParams = new HttpParams();
    if (params?.status) httpParams = httpParams.set('status', params.status);
    if (params?.page) httpParams = httpParams.set('page', params.page.toString());
    if (params?.page_size) httpParams = httpParams.set('page_size', params.page_size.toString());
    
    return this.http.get<TicketSearchResult>(`${environment.apiUrl}/sellers/me/tickets`, { params: httpParams });
  }
}
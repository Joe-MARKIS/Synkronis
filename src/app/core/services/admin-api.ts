import {HttpClient, HttpHeaders} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {firstValueFrom} from 'rxjs';
import {
  AdminUserRecord,
  AnalyticsOverview,
  AuditLogEntry,
  CmsArticle,
  CmsClientReview,
  CmsInquiry,
  CmsMediaAsset,
  CmsProduct,
  CmsProject,
  CmsService,
  CmsTeamMember,
} from '../models/cms.models';
import {FirebaseAuthService} from './firebase-auth';

export interface DashboardPayload {
  stats: {
    publishedServices: number;
    publishedProjects: number;
    publishedProducts: number;
    publishedArticles: number;
    publishedReviews: number;
    pendingReviews: number;
    contactMessages: number;
    projectInquiries: number;
    newInquiries: number;
    draftsCount: number;
    mediaCount: number;
    totalViews: number;
  };
  recentActivity: AuditLogEntry[];
  recentInquiries: CmsInquiry[];
}

@Injectable({providedIn: 'root'})
export class AdminApiService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(FirebaseAuthService);

  private async getHeaders(): Promise<HttpHeaders> {
    let token = this.auth.idToken();
    if (!token) {
      token = await this.auth.refreshToken();
    }
    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`,
    });
  }

  async getDashboard(): Promise<DashboardPayload> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.get<DashboardPayload>('/api/admin/dashboard', {headers}),
    );
  }

  // Services
  async listServices(): Promise<CmsService[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<CmsService[]>('/api/admin/services', {headers}));
  }
  async createService(payload: Partial<CmsService>): Promise<CmsService> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.post<CmsService>('/api/admin/services', payload, {headers}),
    );
  }
  async updateService(id: number, payload: Partial<CmsService>): Promise<CmsService> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.put<CmsService>(`/api/admin/services/${id}`, payload, {headers}),
    );
  }
  async deleteService(id: number): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(this.http.delete(`/api/admin/services/${id}`, {headers}));
  }

  // Projects
  async listProjects(): Promise<CmsProject[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<CmsProject[]>('/api/admin/projects', {headers}));
  }
  async createProject(payload: Partial<CmsProject>): Promise<CmsProject> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.post<CmsProject>('/api/admin/projects', payload, {headers}),
    );
  }
  async updateProject(id: number, payload: Partial<CmsProject>): Promise<CmsProject> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.put<CmsProject>(`/api/admin/projects/${id}`, payload, {headers}),
    );
  }
  async deleteProject(id: number): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(this.http.delete(`/api/admin/projects/${id}`, {headers}));
  }

  // Products
  async listProducts(): Promise<CmsProduct[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<CmsProduct[]>('/api/admin/products', {headers}));
  }
  async createProduct(payload: Partial<CmsProduct>): Promise<CmsProduct> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.post<CmsProduct>('/api/admin/products', payload, {headers}),
    );
  }
  async updateProduct(id: number, payload: Partial<CmsProduct>): Promise<CmsProduct> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.put<CmsProduct>(`/api/admin/products/${id}`, payload, {headers}),
    );
  }
  async deleteProduct(id: number): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(this.http.delete(`/api/admin/products/${id}`, {headers}));
  }

  // Articles
  async listArticles(): Promise<CmsArticle[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<CmsArticle[]>('/api/admin/articles', {headers}));
  }
  async createArticle(payload: Partial<CmsArticle>): Promise<CmsArticle> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.post<CmsArticle>('/api/admin/articles', payload, {headers}),
    );
  }
  async updateArticle(id: number, payload: Partial<CmsArticle>): Promise<CmsArticle> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.put<CmsArticle>(`/api/admin/articles/${id}`, payload, {headers}),
    );
  }
  async deleteArticle(id: number): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(this.http.delete(`/api/admin/articles/${id}`, {headers}));
  }

  // Team
  async listTeam(): Promise<CmsTeamMember[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<CmsTeamMember[]>('/api/admin/team', {headers}));
  }
  async createTeamMember(payload: Partial<CmsTeamMember>): Promise<CmsTeamMember> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.post<CmsTeamMember>('/api/admin/team', payload, {headers}),
    );
  }
  async updateTeamMember(
    id: number,
    payload: Partial<CmsTeamMember>,
  ): Promise<CmsTeamMember> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.put<CmsTeamMember>(`/api/admin/team/${id}`, payload, {headers}),
    );
  }
  async deleteTeamMember(id: number): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(this.http.delete(`/api/admin/team/${id}`, {headers}));
  }

  // Client Reviews
  async listReviews(): Promise<CmsClientReview[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<CmsClientReview[]>('/api/admin/reviews', {headers}));
  }
  async createReview(payload: Partial<CmsClientReview>): Promise<CmsClientReview> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.post<CmsClientReview>('/api/admin/reviews', payload, {headers}),
    );
  }
  async updateReview(
    id: number,
    payload: Partial<CmsClientReview>,
  ): Promise<CmsClientReview> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.put<CmsClientReview>(`/api/admin/reviews/${id}`, payload, {headers}),
    );
  }
  async deleteReview(id: number): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(this.http.delete(`/api/admin/reviews/${id}`, {headers}));
  }

  // Inquiries
  async listInquiries(): Promise<CmsInquiry[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<CmsInquiry[]>('/api/admin/inquiries', {headers}));
  }
  async updateInquiry(
    id: number,
    payload: Partial<Pick<CmsInquiry, 'status' | 'internalNotes' | 'assignedTo'>>,
  ): Promise<CmsInquiry> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.patch<CmsInquiry>(`/api/admin/inquiries/${id}`, payload, {headers}),
    );
  }
  async deleteInquiry(id: number): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(this.http.delete(`/api/admin/inquiries/${id}`, {headers}));
  }
  async exportInquiriesCsv(): Promise<Blob> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.get('/api/admin/inquiries/export', {
        headers,
        responseType: 'blob',
      }),
    );
  }

  // Media
  async listMedia(): Promise<CmsMediaAsset[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<CmsMediaAsset[]>('/api/admin/media', {headers}));
  }
  async createMedia(payload: Partial<CmsMediaAsset>): Promise<CmsMediaAsset> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.post<CmsMediaAsset>('/api/admin/media', payload, {headers}),
    );
  }
  async updateMedia(
    id: number,
    payload: Partial<CmsMediaAsset>,
  ): Promise<CmsMediaAsset> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.put<CmsMediaAsset>(`/api/admin/media/${id}`, payload, {headers}),
    );
  }
  async deleteMedia(id: number, force = false): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(
      this.http.delete(`/api/admin/media/${id}${force ? '?force=true' : ''}`, {
        headers,
      }),
    );
  }

  // Configs (homepage, settings, faqs)
  async getConfig<T>(key: 'homepage' | 'settings' | 'faqs'): Promise<T> {
    const headers = await this.getHeaders();
    return firstValueFrom(this.http.get<T>(`/api/admin/configs/${key}`, {headers}));
  }
  async updateConfig<T>(key: 'homepage' | 'settings' | 'faqs', data: T): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(
      this.http.put(`/api/admin/configs/${key}`, data, {headers}),
    );
  }

  // Analytics
  async getAnalytics(): Promise<AnalyticsOverview> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.get<AnalyticsOverview>('/api/admin/analytics', {headers}),
    );
  }

  // Security & Users
  async listUsers(): Promise<AdminUserRecord[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.get<AdminUserRecord[]>('/api/admin/users', {headers}),
    );
  }
  async createUser(payload: {
    email: string;
    name: string;
    role: string;
  }): Promise<AdminUserRecord> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.post<AdminUserRecord>('/api/admin/users', payload, {headers}),
    );
  }
  async updateUser(
    id: number,
    payload: {role?: string; active?: boolean},
  ): Promise<AdminUserRecord> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.patch<AdminUserRecord>(`/api/admin/users/${id}`, payload, {
        headers,
      }),
    );
  }
  async deleteUser(id: number): Promise<void> {
    const headers = await this.getHeaders();
    await firstValueFrom(this.http.delete(`/api/admin/users/${id}`, {headers}));
  }
  async listAuditLogs(): Promise<AuditLogEntry[]> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.get<AuditLogEntry[]>('/api/admin/audit-logs', {headers}),
    );
  }
  async downloadBackup(): Promise<Blob> {
    const headers = await this.getHeaders();
    return firstValueFrom(
      this.http.get('/api/admin/backup', {
        headers,
        responseType: 'blob',
      }),
    );
  }
}

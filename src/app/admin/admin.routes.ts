import {Routes} from '@angular/router';
import {adminAuthGuard} from '../core/guards/admin-auth.guard';
import {AdminLayout} from './admin-layout';
import {AdminAnalyticsPage} from './pages/admin-analytics';
import {AdminDashboardPage} from './pages/admin-dashboard';
import {AdminHomepagePage} from './pages/admin-homepage';
import {AdminInquiriesPage} from './pages/admin-inquiries';
import {AdminLoginPage} from './pages/admin-login';
import {AdminMediaPage} from './pages/admin-media';
import {AdminPortfolioPage} from './pages/admin-portfolio';
import {AdminProductsPage} from './pages/admin-products';
import {AdminReviewsPage} from './pages/admin-reviews';
import {AdminSecurityPage} from './pages/admin-security';
import {AdminServicesPage} from './pages/admin-services';
import {AdminSettingsPage} from './pages/admin-settings';
import {AdminTranslationsPage} from './pages/admin-translations';

export const ADMIN_ROUTES: Routes = [
  {path: 'login', component: AdminLoginPage},
  {
    path: '',
    component: AdminLayout,
    canActivate: [adminAuthGuard],
    children: [
      {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
      {path: 'dashboard', component: AdminDashboardPage},
      {path: 'homepage', component: AdminHomepagePage},
      {path: 'services', component: AdminServicesPage},
      {path: 'portfolio', component: AdminPortfolioPage},
      {path: 'products', component: AdminProductsPage},
      {path: 'reviews', component: AdminReviewsPage},
      {path: 'inquiries', component: AdminInquiriesPage},
      {path: 'media', component: AdminMediaPage},
      {path: 'translations', component: AdminTranslationsPage},
      {path: 'settings', component: AdminSettingsPage},
      {path: 'analytics', component: AdminAnalyticsPage},
      {path: 'security', component: AdminSecurityPage},
    ],
  },
];

import {Routes} from '@angular/router';
import {adminAuthGuard} from './core/guards/admin-auth.guard';
import {AdminLayout} from './admin/admin-layout';
import {AdminAnalyticsPage} from './admin/pages/admin-analytics';
import {AdminDashboardPage} from './admin/pages/admin-dashboard';
import {AdminHomepagePage} from './admin/pages/admin-homepage';
import {AdminInquiriesPage} from './admin/pages/admin-inquiries';
import {AdminInsightsPage} from './admin/pages/admin-insights';
import {AdminLoginPage} from './admin/pages/admin-login';
import {AdminMediaPage} from './admin/pages/admin-media';
import {AdminPortfolioPage} from './admin/pages/admin-portfolio';
import {AdminProductsPage} from './admin/pages/admin-products';
import {AdminSecurityPage} from './admin/pages/admin-security';
import {AdminServicesPage} from './admin/pages/admin-services';
import {AdminSettingsPage} from './admin/pages/admin-settings';
import {AdminTeamPage} from './admin/pages/admin-team';
import {AdminTranslationsPage} from './admin/pages/admin-translations';
import {AboutPage} from './public/pages/about/about';
import {ContactPage} from './public/pages/contact/contact';
import {StartProjectPage} from './public/pages/contact/start-project';
import {HomePage} from './public/pages/home/home';
import {ArticleDetailPage} from './public/pages/insights/article-detail';
import {InsightsPage} from './public/pages/insights/insights';
import {FaqPage, LegalPage, NotFoundPage, ThankYouPage} from './public/pages/misc/misc-pages';
import {PortfolioPage} from './public/pages/portfolio/portfolio';
import {ProjectDetailPage} from './public/pages/portfolio/project-detail';
import {ProductDetailPage} from './public/pages/products/product-detail';
import {ProductsPage} from './public/pages/products/products';
import {ServiceDetailPage} from './public/pages/services/service-detail';
import {ServicesPage} from './public/pages/services/services';
import {PublicLayout} from './public/public-layout';

const publicChildRoutes: Routes = [
  {path: '', component: HomePage},
  {path: 'services', component: ServicesPage},
  {path: 'services/:slug', component: ServiceDetailPage},
  {path: 'portfolio', component: PortfolioPage},
  {path: 'portfolio/:slug', component: ProjectDetailPage},
  {path: 'digital-products', component: ProductsPage},
  {path: 'digital-products/:slug', component: ProductDetailPage},
  {path: 'about', component: AboutPage},
  {path: 'insights', component: InsightsPage},
  {path: 'insights/:slug', component: ArticleDetailPage},
  {path: 'contact', component: ContactPage},
  {path: 'start-project', component: StartProjectPage},
  {path: 'faq', component: FaqPage},
  {path: 'privacy-policy', component: LegalPage, data: {legalKind: 'privacy'}},
  {path: 'terms', component: LegalPage, data: {legalKind: 'terms'}},
  {path: 'cookie-policy', component: LegalPage, data: {legalKind: 'cookies'}},
  {path: 'thank-you', component: ThankYouPage},
  {path: '**', component: NotFoundPage},
];

export const routes: Routes = [
  {path: '', redirectTo: 'en', pathMatch: 'full'},
  {path: 'admin/login', component: AdminLoginPage},
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [adminAuthGuard],
    children: [
      {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
      {path: 'dashboard', component: AdminDashboardPage},
      {path: 'homepage', component: AdminHomepagePage},
      {path: 'services', component: AdminServicesPage},
      {path: 'portfolio', component: AdminPortfolioPage},
      {path: 'products', component: AdminProductsPage},
      {path: 'team', component: AdminTeamPage},
      {path: 'insights', component: AdminInsightsPage},
      {path: 'inquiries', component: AdminInquiriesPage},
      {path: 'media', component: AdminMediaPage},
      {path: 'translations', component: AdminTranslationsPage},
      {path: 'settings', component: AdminSettingsPage},
      {path: 'analytics', component: AdminAnalyticsPage},
      {path: 'security', component: AdminSecurityPage},
    ],
  },
  {
    path: 'en',
    component: PublicLayout,
    children: publicChildRoutes,
  },
  {
    path: 'fr',
    component: PublicLayout,
    children: publicChildRoutes,
  },
  {
    path: '**',
    component: PublicLayout,
    children: [{path: '', component: NotFoundPage}],
  },
];

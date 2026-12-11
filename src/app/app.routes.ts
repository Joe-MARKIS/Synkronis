import {Routes} from '@angular/router';
import {AboutPage} from './public/pages/about/about';
import {ContactPage} from './public/pages/contact/contact';
import {StartProjectPage} from './public/pages/contact/start-project';
import {HomePage} from './public/pages/home/home';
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
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then((m) => m.ADMIN_ROUTES),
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

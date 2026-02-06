import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { loginGuard } from './guards/login.guard';
import { Home } from './home/home';
import { Login } from './login/login';
import { PrivatePage } from './private-page/private-page';
import { PublicPage } from './public-page/public-page';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'private-page',
    component: PrivatePage,
    canActivate: [authGuard],
  },
  {
    path: 'public-page',
    component: PublicPage,
  },
  {
    path: 'very-fat-page',
    loadComponent: () => import('./very-fat-page/very-fat-page').then((mod) => mod.VeryFatPage),
    canActivate: [authGuard],
  },
  {
    path: 'login',
    component: Login,
    canActivate: [loginGuard],
  },
];

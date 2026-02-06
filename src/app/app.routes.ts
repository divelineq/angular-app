import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { PrivatePage } from './private-page/private-page';
import { PublicPage } from './public-page/public-page';
import { VeryFatPage } from './very-fat-page/very-fat-page';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'private-page',
    component: PrivatePage,
  },
  {
    path: 'public-page',
    component: PublicPage,
  },
  {
    path: 'very-fat-page',
    component: VeryFatPage,
  },
  {
    path: 'login',
    component: Login,
  },
];

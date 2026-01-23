import { Routes } from '@angular/router';
import { HeroPage } from './pages/hero/hero-page/hero-page';
import { Counter } from './pages/counter/counter';

export const routes: Routes = [
  {
    path: 'hero',
    component: HeroPage
  },
  {
    path: '',
    component: Counter
  },
];

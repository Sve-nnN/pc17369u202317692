import { Routes } from '@angular/router';

const baseTitle='App Learning';
const home = () => import('./shared/presentation/views/home/home').then(m => m.Home);
export const routes: Routes = [
    {path:'cards', loadComponent: () => import('./shared/presentation/views/cards/cards').then(m => m.Cards), title: baseTitle+' - Cards' },
    {path:'', loadComponent: home, title: baseTitle+' - Home' },
    {path:'**', loadComponent: () => import('./shared/presentation/views/not-found/not-found').then(m => m.NotFound), title: baseTitle+' - Not Found' }
]
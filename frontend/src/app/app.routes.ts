import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [
    {
      path: 'home',
      loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
    },
    {
      path: 'about',
      loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent)
    },
    {
      path: '',
      component: LayoutComponent,
      children: [
        {
          path: 'editor',
          loadComponent: () => import('./features/editor/editor.component').then(m => m.EditorComponent),
          data: { title: 'Editor de Fotos' }
        },
        {
          path: 'stickers',
          loadComponent: () => import('./features/editor/editor.component').then(m => m.EditorComponent)
        },
        // {
        //   path: 'estereografia',
        //   loadComponent: () => import('./features/estereografia/estereografia.component').then(m => m.EstereografiaComponent)
        // },
        // {
        //   path: 'animar-retratos',
        //   loadComponent: () => import('./features/animar-retratos/animar-retratos.component').then(m => m.AnimarRetratosComponent)
        // },
        { path: '', redirectTo: 'editor', pathMatch: 'full' }
      ]
    },
    { path: '**', redirectTo: 'home' }
];

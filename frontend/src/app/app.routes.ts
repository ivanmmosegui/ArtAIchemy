import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { MainPageLayoutComponent } from './layout/main-page-layout/main-page-layout.component';

export const routes: Routes = [
    {
      path:'',
      component: MainPageLayoutComponent,
      children: [
        {
          path: 'home',
          loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
        },
        {
          path: 'about',
          loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent)
        }
      ]
    },
    {
      path: 'workspace',
      component: LayoutComponent,
      children: [
        {
          path: 'editor',
          loadComponent: () => import('./features/editor/editor.component').then(m => m.EditorComponent),
          data: { title: 'Editor de Fotos' }
        },
        {
          path: 'stickers',
          loadComponent: () => import('./features/stickers/stickers.component').then(m => m.StickersComponent),
          data: { title: 'Creador de stickers' }
        },
        {
          path: 'stereoscopy',
          loadComponent: () => import('./features/stereoscopy/stereoscopy.component').then(m => m.StereoscopyComponent),
          data: { title: 'Estereoscopia' }
        },
        // {
        //   path: 'animar-retratos',
        //   loadComponent: () => import('./features/animar-retratos/animar-retratos.component').then(m => m.AnimarRetratosComponent)
        // },
        { path: '', redirectTo: 'editor', pathMatch: 'full' }
      ]
    },
    { path: '**', redirectTo: 'home' }
];

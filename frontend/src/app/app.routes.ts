import { Routes } from '@angular/router';
import { WorkspaceLayoutComponent } from './layout/workspace-layout/workspace-layout.component';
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
        },
        { path: '', redirectTo: 'home', pathMatch: 'full' }
      ]
    },
    {
      path: 'workspace',
      component: WorkspaceLayoutComponent,
      children: [
        {
          path: '',
          loadComponent: () => import('./components/welcome/welcome.component').then(m => m.WelcomeComponent)
        },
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
        {
          path: 'portrait-animation',
          loadComponent: () => import('./features/portrait-animation/portrait-animation.component').then(m => m.PortraitAnimationComponent),
          data: { title: 'Animación de retratos' }
        },
        {
          path: 'nst',
          loadComponent: () => import('./features/nst/nst.component').then(m => m.NstComponent),
          data: { title: 'Neural Style Transfer' }
        }
      ]
    },
    { path: '**', redirectTo: 'home' }
];

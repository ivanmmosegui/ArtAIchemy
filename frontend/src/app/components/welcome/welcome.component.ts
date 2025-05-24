import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss'
})
export class WelcomeComponent {
  readonly welcomeTitle = '¿Qué quieres hacer hoy?';
  
  // Feature names
  readonly stickersFeatureName = 'Stickers';
  readonly stereoscopyFeatureName = 'Estereoscopía';
  readonly portraitAnimationFeatureName = 'Animación de Retratos';
  readonly nstFeatureName = 'NST';
  
  // Feature routes
  readonly stickersRoute = '/stickers';
  readonly stereoscopyRoute = '/stereoscopy';
  readonly portraitAnimationRoute = '/portrait-animation';
  readonly nstRoute = '/nst';
}

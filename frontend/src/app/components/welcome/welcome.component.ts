import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss'
})
export class WelcomeComponent {
  // Properties for the welcome component
  welcomeTitle = '¡Es hora de crear!';
  welcomeSubtitle = 'Usa nuestras herramientas para generar, editar y transformar imágenes con inteligencia artificial.';
  instructionsTitle = 'Comenzar es muy fácil';
  instructionsText = 'Para comenzar, selecciona la funcionalidad que deseas utilizar desde la barra lateral izquierda.';
  aiFeaturesText = 'Cada herramienta te permitirá crear contenido único con tecnología de IA';
}

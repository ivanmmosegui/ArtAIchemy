import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { WelcomeComponent } from './welcome.component';
import { byTestId, createComponentFactory, Spectator } from '@ngneat/spectator/jest';

describe('WelcomeComponent', () => {
  let spectator: Spectator<WelcomeComponent>;

  const createComponent = createComponentFactory({
    component: WelcomeComponent,
    imports: [RouterTestingModule],
    providers: [],
    detectChanges: true
  });

  beforeEach(() => {
    spectator = createComponent();
  });

  it('debería crearse', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería renderizar el título y elementos principales', () => {
    // Check main title
    const titleElement = spectator.query('#workspace-welcome-title');
    expect(titleElement).toBeTruthy();
    expect(titleElement?.textContent?.trim()).toBe(spectator.component.welcomeTitle);
    
    // Check subtitle
    const subtitleElement = spectator.query('#welcome-subtitle');
    expect(subtitleElement).toBeTruthy();
    expect(subtitleElement?.textContent?.trim()).toBe(spectator.component.welcomeSubtitle);
    
    // Check instructions card
    const instructionsCard = spectator.query('#instructions-card');
    expect(instructionsCard).toBeTruthy();
    
    // Check info icon
    const infoIcon = spectator.query('#info-icon');
    expect(infoIcon).toBeTruthy();
    
    // Check instructions title
    const instructionsTitle = spectator.query('#instructions-title');
    expect(instructionsTitle).toBeTruthy();
    expect(instructionsTitle?.textContent?.trim()).toBe(spectator.component.instructionsTitle);
    
    // Check instructions text
    const instructionsText = spectator.query('#instructions-text');
    expect(instructionsText).toBeTruthy();
    expect(instructionsText?.textContent?.trim()).toBe(spectator.component.instructionsText);
    
    // Check AI features text
    const aiFeaturesText = spectator.query('#ai-features-text');
    expect(aiFeaturesText).toBeTruthy();
    expect(aiFeaturesText?.textContent?.trim()).toBe(spectator.component.aiFeaturesText);
  });

  it('debería tener las propiedades correctas', () => {
    expect(spectator.component.welcomeTitle).toBe('¡Es hora de crear!');
    expect(spectator.component.welcomeSubtitle).toContain('inteligencia artificial');
    expect(spectator.component.instructionsTitle).toBe('Comenzar es muy fácil');
    expect(spectator.component.instructionsText).toContain('barra lateral izquierda');
    expect(spectator.component.aiFeaturesText).toContain('tecnología de IA');
  });
});

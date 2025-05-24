import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { AboutComponent } from './about.component';
import { byText } from '@ngneat/spectator';
import { RouterModule } from '@angular/router';

describe('AboutComponent', () => {
  let spectator: Spectator<AboutComponent>;
  
  const createComponent = createComponentFactory({
    component: AboutComponent,
    imports: [RouterModule.forRoot([])],
    detectChanges: true
  });

  beforeEach(() => {
    spectator = createComponent();
  });

  it('debería crear el componente correctamente', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería tener un encabezado con el nombre "ArtAIchemy"', () => {
    const heading = spectator.query('#about-title');
    expect(heading).toBeTruthy();
    expect(heading?.textContent).toContain('ArtAIchemy');
  });

  it('debería mostrar texto introductorio sobre la plataforma', () => {
    const introParagraph = spectator.query('#about-intro-paragraph');
    const detailsParagraph = spectator.query('#about-details-paragraph');
    
    expect(introParagraph).toBeTruthy();
    expect(detailsParagraph).toBeTruthy();
    expect(introParagraph?.textContent).toContain('ArtAIchemy es una plataforma');
    expect(detailsParagraph?.textContent).toContain('Desarrollado como Trabajo de Fin de Grado');
  });

  it('debería mostrar el logo de la Universidad de Oviedo', () => {
    const uniLogo = spectator.query('#uniovi-logo');
    expect(uniLogo).toBeTruthy();
    expect(uniLogo?.getAttribute('src')).toContain('assets/images/uniovi_logo.png');
    expect(uniLogo?.getAttribute('alt')).toBe('Logo de Universidad de Oviedo');
  });

  it('debería mostrar el logo de HP SCDS', () => {
    const hpLogo = spectator.query('#hp-logo');
    expect(hpLogo).toBeTruthy();
    expect(hpLogo?.getAttribute('src')).toContain('assets/images/hp_scds_logo.png');
    expect(hpLogo?.getAttribute('alt')).toBe('Logo de HP SCDS');
  });
});
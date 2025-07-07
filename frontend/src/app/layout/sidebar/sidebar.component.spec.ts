import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { SidebarComponent } from './sidebar.component';
import { RouterModule } from '@angular/router';

describe('SidebarComponent', () => {
  let spectator: Spectator<SidebarComponent>;

  const createComponent = createComponentFactory({
    component: SidebarComponent,
    imports: [RouterModule.forRoot([])],
    providers: [],
    mocks: [],
    detectChanges: false
  })

  beforeEach(async () => {
    
    spectator = createComponent({});
    
    // Now trigger change detection
    spectator.detectChanges();
  });

  it('debería crearse correctamente', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería renderizar la cabecera con el nombre de la aplicación', () => {
    expect(spectator.component).toBeTruthy();
    const headerElement = spectator.query('header');
    expect(headerElement).toBeTruthy();
    const appTitleElement = spectator.query('h2');
    expect(appTitleElement).toBeTruthy();
    expect(appTitleElement?.textContent).toContain('ArtAIchemy');
  });

  it('debería renderizar el main con el menú de navegación y los links', () => {
    expect(spectator.component).toBeTruthy();
    const mainElement = spectator.query('main');
    const navElement = spectator.query('nav');
    expect(mainElement).toBeTruthy();
    expect(navElement).toBeTruthy();
  });

  it('debería tener una sección de Favoritos', () => {
    const favoritesSection = spectator.queryAll('section')[0];
    expect(favoritesSection).toBeTruthy();
    const sectionTitle = favoritesSection.querySelector('h3');
    expect(sectionTitle?.textContent).toContain('Favoritos');
  });

  it('debería tener una sección de Operaciones con IA', () => {
    const operationsSection = spectator.queryAll('section')[1];
    expect(operationsSection).toBeTruthy();
    const sectionTitle = operationsSection.querySelector('h3');
    expect(sectionTitle?.textContent).toContain('Operaciones con IA');
  });

  it('debería renderizar los enlaces de la sección Favoritos correctamente', () => {
    const favoritesSection = spectator.queryAll('section')[0];
    const links = favoritesSection.querySelectorAll('app-sidebar-link');
    expect(links.length).toBe(2);

    const homeLink = links[0];
    expect(homeLink.getAttribute('routerLink')).toBe('/home');
    expect(homeLink.getAttribute('label')).toBe('Página Principal');

    const aboutLink = links[1];
    expect(aboutLink.getAttribute('routerLink')).toBe('/workspace/editor');
    expect(aboutLink.getAttribute('label')).toBe('Editor de fotos');
  });

  it('debería renderizar los enlaces de la sección Operaciones con IA correctamente', () => {
    const operationsSection = spectator.queryAll('section')[1];
    const links = operationsSection.querySelectorAll('app-sidebar-link');
    expect(links.length).toBe(4);

    const stickersLink = links[0];
    expect(stickersLink.getAttribute('routerLink')).toBe('/workspace/stickers');
    expect(stickersLink.getAttribute('label')).toBe('Stickers');

    const stereoscopyLink = links[1];
    expect(stereoscopyLink.getAttribute('routerLink')).toBe('/workspace/stereoscopy');
    expect(stereoscopyLink.getAttribute('label')).toBe('Estereoscopía');

    const portraitAnimationLink = links[2];
    expect(portraitAnimationLink.getAttribute('routerLink')).toBe('/workspace/portrait-animation');
    expect(portraitAnimationLink.getAttribute('label')).toBe('Animar Retratos');

    const nstLink = links[3];
    expect(nstLink.getAttribute('routerLink')).toBe('/workspace/nst');
    expect(nstLink.getAttribute('label')).toBe('NST');
  });

  it('debería renderizar el pie de página con la información de las entidades involucrada', () => {
    const footerElement = spectator.query('footer');
    expect(footerElement).toBeTruthy();
    
    const paragraphs = footerElement?.querySelectorAll('p');
    expect(paragraphs?.length).toBe(2);
    
    expect(paragraphs?.[0].textContent).toContain('HP-SCDS');
    expect(paragraphs?.[1].textContent).toContain('Universidad de Oviedo');
  });
});

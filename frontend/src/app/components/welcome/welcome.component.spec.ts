import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { WelcomeComponent } from './welcome.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

describe('WelcomeComponent', () => {
  let spectator: Spectator<WelcomeComponent>;  const createComponent = createComponentFactory({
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
  it('debería renderizar un título y un link por cada funcionalidad', () => {
    const titleElement = spectator.query('#workspace-welcome-title');
    expect(titleElement).toBeTruthy();
    expect(titleElement?.textContent).toBe(spectator.component.welcomeTitle);
    
    const linksList = spectator.queryAll('a');
    expect(linksList.length).toBe(4);
    
    const stickersLink = spectator.query('#stickers-welcome-link');
    expect(stickersLink).toBeTruthy();
    expect(stickersLink?.getAttribute('href')).toContain(spectator.component.stickersRoute);
    const stickersLinkName = spectator.query('#stickers-welcome-link-name');
    expect(stickersLinkName?.textContent?.trim()).toBe(spectator.component.stickersFeatureName);
    
    const stereoscopyLink = spectator.query('#stereoscopy-welcome-link');
    expect(stereoscopyLink).toBeTruthy();
    expect(stereoscopyLink?.getAttribute('href')).toContain(spectator.component.stereoscopyRoute);
    const stereoscopyLinkName = spectator.query('#stereoscopy-welcome-link-name');
    expect(stereoscopyLinkName?.textContent?.trim()).toBe(spectator.component.stereoscopyFeatureName);
    
    const portraitAnimationLink = spectator.query('#portrait-animation-welcome-link');
    expect(portraitAnimationLink).toBeTruthy();
    expect(portraitAnimationLink?.getAttribute('href')).toContain(spectator.component.portraitAnimationRoute);
    const portraitAnimationLinkName = spectator.query('#portrait-animation-welcome-link-name');
    expect(portraitAnimationLinkName?.textContent?.trim()).toBe(spectator.component.portraitAnimationFeatureName);
    
    const nstLink = spectator.query('#nst-welcome-link');
    expect(nstLink).toBeTruthy();
    expect(nstLink?.getAttribute('href')).toContain(spectator.component.nstRoute);
    const nstLinkName = spectator.query('#nst-welcome-link-name');
    expect(nstLinkName?.textContent?.trim()).toBe(spectator.component.nstFeatureName);
  });
});

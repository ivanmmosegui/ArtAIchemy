import { AppComponent } from './app.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

describe('AppComponent', () => {
  let spectator: Spectator<AppComponent>;
  const createComponent = createComponentFactory({
    component: AppComponent,
    imports: [],
    detectChanges: true
  });

  beforeEach(() => {
    spectator = createComponent();
  });

  it('debería crear la aplicación', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería dar un título a la aplicación', () => {
    expect(spectator.component.title).toBe('frontend');
  });

  it('debería renderizar el router-outlet', () => {
    const routerOutlet = spectator.query('router-outlet');
    expect(routerOutlet).toBeTruthy();
  });
});

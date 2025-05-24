import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let spectator: Spectator<FooterComponent>;
  const createComponent = createComponentFactory({
    component: FooterComponent,
    detectChanges: true
  });

  beforeEach(() => {
    spectator = createComponent();
  });

  it('debería crearse', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería mostrar las entidades involucradas en el proyecto', () => {
    const paragraphs = spectator.queryAll('p');
    expect(paragraphs.length).toBe(2);
    expect(paragraphs[0].textContent).toContain('HP SCDS - Observatorio Tecnológico');
    expect(paragraphs[1].textContent).toContain('Universidad de Oviedo');
  });
});

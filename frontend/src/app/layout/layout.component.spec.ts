import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { LayoutComponent } from './layout.component';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';

describe('LayoutComponent', () => {
  let spectator: Spectator<LayoutComponent>;

  const createComponent = createComponentFactory({
    component: LayoutComponent,
    imports: [RouterModule.forRoot([])],
    providers: [],
    mocks: [],
    detectChanges: true
  });

  beforeEach(() => {
    spectator = createComponent();
  });

  it('debería crear el componente', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería renderizar la estructura correcta', () => {
    const mainElement = spectator.query('main');
    const sidebarElement = spectator.query('app-sidebar');
    const headerElement = spectator.query('main > app-header');
    const articleElement = spectator.query('main > article');

    expect(mainElement).toBeTruthy();
    expect(sidebarElement).toBeTruthy();
    expect(headerElement).toBeTruthy();
    expect(articleElement).toBeTruthy();
  });
});
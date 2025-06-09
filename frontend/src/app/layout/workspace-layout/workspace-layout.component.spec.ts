import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { WorkspaceLayoutComponent } from './workspace-layout.component';
import { RouterModule } from '@angular/router';

describe('LayoutComponent', () => {
  let spectator: Spectator<WorkspaceLayoutComponent>;

  const createComponent = createComponentFactory({
    component: WorkspaceLayoutComponent,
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
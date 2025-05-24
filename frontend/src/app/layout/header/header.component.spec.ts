import { HeaderComponent } from './header.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { NavigationEnd, Router } from '@angular/router';
import { Subject } from 'rxjs';

describe('HeaderComponent', () => {
  let spectator: Spectator<HeaderComponent>;
  let routerMock: Partial<Router>;
  const routerEvents$ = new Subject<any>();

  const testPageName = 'Página Test';
  const testPageUrl = '/test';
  
  const createComponent = createComponentFactory({
    component: HeaderComponent,
    imports: [],
    providers: [],
    mocks: [Router],
    detectChanges: true
  });
  

  beforeEach(async () => {
    routerMock = {
      events: routerEvents$.asObservable(),
      routerState: {
        snapshot: {
          root: {
            firstChild: {
              firstChild: null,
              data: { title: testPageName },
            },
          },
        },
      } as any,
    };
    spectator = createComponent({
      providers: [
        {provide: Router, useValue: routerMock}
      ]
  });

  });

  it('debería crearse', () => {
    expect(spectator).toBeTruthy();
  });

  it('debería actualizar el título al navegar si hay un valor vinculado', () => {
    routerEvents$.next(new NavigationEnd(1, '', testPageUrl));
    expect(spectator.component.headerTitle).toBe(testPageName);
  });

  it('debería usar el título por defecto si no hay valor de título', () => {
    (routerMock.routerState!.snapshot.root.firstChild as any).data = {};
    routerEvents$.next(new NavigationEnd(2, '', testPageUrl));
    expect(spectator.component.headerTitle).toBe(spectator.component.defaultTitle);
  });


});

import { MainPageLayoutComponent } from './main-page-layout.component';
import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';

describe('MainPageLayoutComponent', () => {
  let spectator: Spectator<MainPageLayoutComponent>;
  
  const createComponent = createComponentFactory({
    component: MainPageLayoutComponent,
    imports: [],
    providers: [],
    mocks: [],
    detectChanges: true
  });
  

  beforeEach(async () => {
    spectator = createComponent({});
  });

  it('debería crear el componente', () => {
    expect(spectator.component).toBeTruthy();
  });

  it("debería renderizar la layout principal", () {
    const fullScreenContainerElement = spectator.query('#full-screen-container');
    const mainContainerElement = spectator.query('#main-container');
    const overlayElement = spectator.query('#overlay');
    const contentOutletElement = spectator.query('#content-outlet');

    expect(fullScreenContainerElement).toBeTruthy();
    expect(mainContainerElement).toBeTruthy();
    expect(overlayElement).toBeTruthy();
    expect(contentOutletElement).toBeTruthy();
  })
});

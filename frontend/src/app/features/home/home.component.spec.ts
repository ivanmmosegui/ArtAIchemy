import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { HomeComponent } from './home.component';
import { FeaturesDataService } from '../../services/features-data/features-data.service';
import { FeatureSectionComponent } from '../../components/feature-section/feature-section.component';
import { ScrollTopModule } from 'primeng/scrolltop';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';

describe('HomeComponent', () => {
  let spectator: Spectator<HomeComponent>;
  let featuresDataServiceMock: jest.Mocked<FeaturesDataService>;
  
  const createComponent = createComponentFactory({
    component: HomeComponent,
    imports: [
      CommonModule, 
      FeatureSectionComponent,
      ScrollTopModule,
      RouterModule.forRoot([])
    ],
    mocks: [FeaturesDataService],
    detectChanges: true
  });

  beforeEach(() => {
    jest.useFakeTimers();
    featuresDataServiceMock = TestBed.inject(FeaturesDataService) as jest.Mocked<FeaturesDataService>;
    featuresDataServiceMock.getAllFeatures.mockReturnValue(['feature1', 'feature2']);
    featuresDataServiceMock.getFeatureContent.mockReturnValue({
      title: 'Test Feature',
      subtitle: 'Test Subtitle',
      description: 'Test Description',
      additionalText: 'Test Additional Text',
      imageSrc: 'test-image.jpg',
      imageAlt: 'Test Image Alt',
      link: '/test-link'
    });
    spectator = createComponent();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('debería crear el componente', () => {
    expect(spectator.component).toBeTruthy();
  });

  it('debería inicializar featureKeys en ngOnInit', () => {
    expect(featuresDataServiceMock.getAllFeatures).toHaveBeenCalled();
    expect(spectator.component.featureKeys).toEqual(['feature1', 'feature2']);
  });

  it('debería establecer el índice de la pestaña activa', () => {
    spectator.component.setActiveTab(2);
    expect(spectator.component.activeTabIndex).toBe(2);
  });

  it('debería obtener el título de la característica desde el servicio', () => {
    const title = spectator.component.getFeatureTitle('feature1');
    
    expect(featuresDataServiceMock.getFeatureContent).toHaveBeenCalledWith('feature1');
    expect(title).toBe('Test Feature');
  });
  it('debería desplazarse a la sección de características cuando se llama a scrollToFeatures', () => {
    spectator.detectChanges();
    const scrollIntoViewMock = jest.fn();
    const mockElement = { scrollIntoView: scrollIntoViewMock };
    
    const getElementByIdSpy = jest.spyOn(document, 'getElementById').mockReturnValue(mockElement as any);

    spectator.component.scrollToFeatures();
    
    expect(getElementByIdSpy).toHaveBeenCalledWith('features-section');
    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start'
    });
    
    getElementByIdSpy.mockRestore();
  });

  it('debería mostrar el título y el subtítulo de bienvenida', () => {
    const title = spectator.query('#home-title');
    const subtitle = spectator.query('#home-subtitle');
    expect(title).toBeTruthy();
    expect(subtitle).toBeTruthy();
    expect(title?.textContent).toContain('Bienvenido a ArtAlchemy');
    expect(subtitle?.textContent).toContain('Tu plataforma de modernización de obras de arte');
  });

  it('debería mostrar botones de navegación', () => {
    const startButton = spectator.query('#home-start-button');
    const featuresButton = spectator.query('#home-features-button');
    const aboutButton = spectator.query('#home-about-button');
    
    expect(startButton).toBeTruthy();
    expect(featuresButton).toBeTruthy();
    expect(aboutButton).toBeTruthy();
    expect(startButton?.textContent?.trim()).toBe('Comenzar');
    expect(featuresButton?.textContent?.trim()).toBe('¿Qué puedo hacer?');
    expect(aboutButton?.textContent?.trim()).toBe('¿Qué es ArtAIchemy?');
  });

  it('debería mostrar la sección con las funcionalidades', () => {
    const featuresSection = spectator.query('#features-section');

    expect(featuresSection).toBeTruthy();
  });
});
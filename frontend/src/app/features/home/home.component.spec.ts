import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home.component';
import { FeaturesDataService } from '../../shared/data/features-data.service';
import { ElementRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let featuresDataServiceMock: jest.Mocked<FeaturesDataService>;

  beforeEach(() => {
    // Configurar los temporizadores falsos de Jest
    jest.useFakeTimers();
    
    featuresDataServiceMock = {
      getAllFeatures: jest.fn().mockReturnValue(['feature1', 'feature2']),
      getFeatureContent: jest.fn().mockReturnValue({ title: 'Test Feature' }),
      getAllFeaturesContent: jest.fn()
    } as unknown as jest.Mocked<FeaturesDataService>;

    TestBed.configureTestingModule({
      imports: [
        CommonModule,
        RouterModule.forRoot([])
      ],
      providers: [
        { provide: FeaturesDataService, useValue: featuresDataServiceMock }
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
  });

  // Restaurar los temporizadores reales después de cada prueba
  afterEach(() => {
    jest.useRealTimers();
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería inicializar featureKeys en ngOnInit', () => {
    component.ngOnInit();
    expect(featuresDataServiceMock.getAllFeatures).toHaveBeenCalled();
    expect(component.featureKeys).toEqual(['feature1', 'feature2']);
  });

  it('debería establecer el índice de la pestaña activa', () => {
    component.setActiveTab(2);
    expect(component.activeTabIndex).toBe(2);
  });

  it('debería obtener el título de la característica desde el servicio', () => {
    const title = component.getFeatureTitle('feature1');
    expect(featuresDataServiceMock.getFeatureContent).toHaveBeenCalledWith('feature1');
    expect(title).toBe('Test Feature');
  });

  it('debería desplazarse a la sección de características cuando se llama a scrollToFeatures', () => {
    // Crear un espía para el método scrollIntoView
    const scrollIntoViewMock = jest.fn();
    
    // Simular el nativeElement y su método scrollIntoView
    component.featuresSection = {
      nativeElement: {
        scrollIntoView: scrollIntoViewMock
      }
    } as unknown as ElementRef;

    // Llamar al método a probar
    component.scrollToFeatures();
    
    // Usar setTimeout para esperar a que se complete el setTimeout interno
    jest.advanceTimersByTime(100);
    
    // Comprobar si scrollIntoView fue llamado con los parámetros correctos
    expect(scrollIntoViewMock).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start'
    });
  });

  it('debería manejar scrollToFeatures cuando featuresSection es indefinido', () => {
    // Establecer featuresSection como indefinido
    component.featuresSection = undefined as any;
    
    // Esto no debería lanzar un error
    expect(() => {
      component.scrollToFeatures();
      jest.advanceTimersByTime(100);
    }).not.toThrow();
  });
});
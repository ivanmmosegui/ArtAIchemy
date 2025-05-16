import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureSectionComponent } from './feature-section.component';
import { FeaturesDataService, FeatureContent } from '../../shared/data/features-data.service';
import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';

// Contenido de ejemplo para las pruebas
const mockFeatureContent: FeatureContent = {
  title: 'Test Feature',
  subtitle: 'Test Subtitle',
  description: 'Test Description',
  additionalText: 'Additional Test Text',
  imageSrc: 'test-image.jpg',
  imageAlt: 'Test Image Alt',
  link: '/test/link'
};

describe('FeatureSectionComponent', () => {
  let component: FeatureSectionComponent;
  let fixture: ComponentFixture<FeatureSectionComponent>;
  let featuresDataServiceMock: jest.Mocked<FeaturesDataService>;
  
  beforeEach(async () => {
    // Crear un mock del servicio FeaturesDataService
    featuresDataServiceMock = {
      getFeatureContent: jest.fn().mockReturnValue(mockFeatureContent),
      getAllFeatures: jest.fn(),
      getAllFeaturesContent: jest.fn()
    } as unknown as jest.Mocked<FeaturesDataService>;
    
    await TestBed.configureTestingModule({
      imports: [
        FeatureSectionComponent, 
        CommonModule, 
        RouterModule // Usar RouterTestingModule en lugar de RouterModule
      ],
      providers: [
        { provide: FeaturesDataService, useValue: featuresDataServiceMock },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'testParam'
              }
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureSectionComponent);
    component = fixture.componentInstance;
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });
  
  it('debería renderizar el componente cuando tiene datos', () => {
    // Asignar una clave de característica y preparar el contenido
    component.featureKey = 'testFeature';
    component.ngOnInit(); // Esto llama a getFeatureContent y establece el contenido
    
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled).toBeTruthy();
    // Verificar que los elementos se renderizan correctamente
    expect(compiled.querySelector('section')).toBeTruthy();
    expect(compiled.querySelector('h2')?.textContent?.trim()).toBe(mockFeatureContent.title);
  });
  
  it('no debería obtener el contenido de la característica cuando featureKey está vacío', () => {
    // Establecer featureKey vacío
    component.featureKey = '';
    
    // Inicializar componente
    component.ngOnInit();
    
    // Comprobar que getFeatureContent no fue llamado
    expect(featuresDataServiceMock.getFeatureContent).not.toHaveBeenCalled();
    // Comprobar que el contenido es un objeto vacío
    expect(component.content).toEqual({} as FeatureContent);
  });
  
  it('debería obtener el contenido de la característica cuando se proporciona featureKey', () => {
    // Establecer un featureKey
    component.featureKey = 'testFeature';
    
    // Inicializar componente
    component.ngOnInit();
    
    // Comprobar que getFeatureContent fue llamado con el featureKey correcto
    expect(featuresDataServiceMock.getFeatureContent).toHaveBeenCalledWith('testFeature');
    // Comprobar que el contenido se establece al contenido mock
    expect(component.content).toEqual(mockFeatureContent);
  });
  
  it('debería ser visible cuando visible es true', () => {
    // Preparar el componente con datos para evitar errores en la plantilla
    component.featureKey = 'testFeature';
    component.ngOnInit();
    
    // Establecer visibilidad a true
    component.visible = true;
    fixture.detectChanges();
    
    const sectionElement = fixture.debugElement.query(By.css('section'));
    expect(sectionElement).toBeTruthy();
    expect(sectionElement.classes['hidden']).toBeFalsy();
  });
  
  it('no debería ser visible cuando visible es false', () => {
    // Preparar el componente con datos para evitar errores en la plantilla
    component.featureKey = 'testFeature';
    component.ngOnInit();
    
    // Establecer visibilidad a false
    component.visible = false;
    fixture.detectChanges();
    
    const sectionElement = fixture.debugElement.query(By.css('section'));
    expect(sectionElement).toBeTruthy();
    expect(sectionElement.classes['hidden']).toBeTruthy();
  });
});

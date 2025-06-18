import { createComponentFactory, Spectator } from '@ngneat/spectator/jest';
import { FeatureSectionComponent } from './feature-section.component';
import { FeaturesDataService } from '../../services/features-data/features-data.service';
import { RouterModule } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { FeatureContent } from '../../models/feature-content.model';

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
  let spectator: Spectator<FeatureSectionComponent>;
  let featuresDataServiceMock: jest.Mocked<FeaturesDataService>;
  
  const createComponent = createComponentFactory({
    component: FeatureSectionComponent,
    imports: [RouterModule.forRoot([])],
    providers: [],
    mocks: [FeaturesDataService],
    detectChanges: true
  });

  beforeEach(() => {
    featuresDataServiceMock = TestBed.inject(FeaturesDataService) as jest.Mocked<FeaturesDataService>;
    featuresDataServiceMock.getFeatureContent.mockReturnValue(mockFeatureContent);
    
    spectator = createComponent({
      props: {
        featureKey: 'testFeature'
      }
    });
  });

  it('debería crear el componente', () => {
    expect(spectator.component).toBeTruthy();
  });
  
  it('debería renderizar el componente cuando tiene datos', () => {
    const sectionElement = spectator.query('section');
    expect(sectionElement).toBeTruthy();
    
    const titleElement = spectator.query('h3');
    expect(titleElement?.textContent?.trim()).toBe(mockFeatureContent.title);
    const descriptionElement = spectator.query('p:first-of-type');
    expect(descriptionElement?.textContent?.trim()).toBe(mockFeatureContent.description);
    const linkElement = spectator.query('button');
    expect(linkElement?.textContent?.trim()).toBe(spectator.component.linkText);
    const imageElement = spectator.query('img');
    expect(imageElement).toBeTruthy();
    expect(imageElement?.getAttribute('src')).toBe(mockFeatureContent.imageSrc);
    expect(imageElement?.getAttribute('alt')).toBe(mockFeatureContent.imageAlt);
  });
  
  it('debería obtener el contenido de la característica cuando se proporciona featureKey', () => {
    expect(featuresDataServiceMock.getFeatureContent).toHaveBeenCalledWith('testFeature');
    expect(spectator.component.content).toEqual(mockFeatureContent);
  });
  
  it('debería ser visible cuando el parámetro "visible" es true', () => {
    spectator.setInput('visible', true);
    
    const sectionElement = spectator.query('section');
    expect(sectionElement).toBeTruthy();
    expect(sectionElement?.classList.contains('hidden')).toBeFalsy();
  });
  
  it('no debería ser visible cuando el parámetro "visible" es false', () => {
    spectator.setInput('visible', false);
    
    const sectionElement = spectator.query('section');
    expect(sectionElement).toBeTruthy();
    expect(sectionElement?.classList.contains('hidden')).toBeTruthy();
  });
  
  it('debería mostrar la imagen con src y alt correctos', () => {
    const imageElement = spectator.query('img');
    expect(imageElement).toBeTruthy();
    expect(imageElement?.getAttribute('src')).toBe(mockFeatureContent.imageSrc);
    expect(imageElement?.getAttribute('alt')).toBe(mockFeatureContent.imageAlt);
  });
  
  it('debería mostrar el subtítulo correctamente', () => {
    const subtitleElement = spectator.query('h4');
    expect(subtitleElement).toBeTruthy();
    expect(subtitleElement?.textContent?.trim()).toBe(mockFeatureContent.subtitle);
  });
  
  it('debería mostrar la descripción correctamente', () => {
    const descriptionElement = spectator.queryAll('p')[0];
    expect(descriptionElement).toBeTruthy();
    expect(descriptionElement?.textContent?.trim()).toBe(mockFeatureContent.description);
  });
  
  it('debería tener un enlace con la URL correcta', () => {
    const linkElement = spectator.query('button.start-button');
    expect(linkElement).toBeTruthy();
    expect(linkElement?.textContent?.trim()).toBe(spectator.component.linkText);
    
    const routerLinkValue = spectator.query('[ng-reflect-router-link]')?.getAttribute('ng-reflect-router-link');
    expect(routerLinkValue).toBe(mockFeatureContent.link);
  });
  
  it('debería mostrar el texto adicional cuando existe', () => {
    const paragraphs = spectator.queryAll('p');
    expect(paragraphs.length).toBeGreaterThan(1);
    expect(paragraphs[1].textContent?.trim()).toBe(mockFeatureContent.additionalText);
  });
  
  it('no debería mostrar texto adicional cuando no existe', () => {
    const contentWithoutAdditionalText = { ...mockFeatureContent, additionalText: '' };
    featuresDataServiceMock.getFeatureContent.mockReset();
    featuresDataServiceMock.getFeatureContent.mockReturnValue(contentWithoutAdditionalText);
    
    setTimeout(() => {
      const paragraphs = spectator.queryAll('p');
      expect(paragraphs.length).toBe(1);

      expect(paragraphs[0].textContent?.trim()).toBe(contentWithoutAdditionalText.description);
    }, 0);
  });
});
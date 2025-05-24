import { createServiceFactory, SpectatorService } from '@ngneat/spectator/jest';
import { FeaturesDataService, FeatureContent, FEATURE_KEYS, FEATURE_CONTENT } from './features-data.service';

describe('FeaturesDataService', () => {
  let spectator: SpectatorService<FeaturesDataService>;
  const createService = createServiceFactory({
    service: FeaturesDataService
  });
  beforeEach(() => {
    spectator = createService();
  });

  it('debería crearse', () => {
    expect(spectator.service).toBeTruthy();
  });

  describe('getFeatureContent', () => {
    it('debería devolver el contenido correcto para la funcionalidad de stickers', () => {
      const stickersContent = spectator.service.getFeatureContent(FEATURE_KEYS.STICKERS_GENERATION);
      
      expect(stickersContent).toBeTruthy();
      expect(stickersContent.title).toBe(FEATURE_CONTENT.STICKERS.TITLE);
      expect(stickersContent.subtitle).toBe(FEATURE_CONTENT.STICKERS.SUBTITLE);
      expect(stickersContent.link).toBe(FEATURE_CONTENT.STICKERS.LINK);
    });
    
    it('debería devolver el contenido correcto para la funcionalidad de estereoscopía', () => {
      const stereoscopyContent = spectator.service.getFeatureContent(FEATURE_KEYS.STEREOSCOPY);
      
      expect(stereoscopyContent).toBeTruthy();
      expect(stereoscopyContent.title).toBe(FEATURE_CONTENT.STEREOSCOPY.TITLE);
      expect(stereoscopyContent.subtitle).toBe(FEATURE_CONTENT.STEREOSCOPY.SUBTITLE);
      expect(stereoscopyContent.link).toBe(FEATURE_CONTENT.STEREOSCOPY.LINK);
    });

    it('debería devolver el contenido correcto para la funcionalidad de animación de retratos', () => {
      const portraitContent = spectator.service.getFeatureContent(FEATURE_KEYS.PORTRAIT_ANIMATION);
      
      expect(portraitContent).toBeTruthy();
      expect(portraitContent.title).toBe(FEATURE_CONTENT.PORTRAIT.TITLE);
      expect(portraitContent.subtitle).toBe(FEATURE_CONTENT.PORTRAIT.SUBTITLE);
      expect(portraitContent.link).toBe(FEATURE_CONTENT.PORTRAIT.LINK);
    });    
    
    it('debería devolver el contenido correcto para la funcionalidad de aplicar NST', () => {
      const nstContent = spectator.service.getFeatureContent(FEATURE_KEYS.NST);
      
      expect(nstContent).toBeTruthy();
      expect(nstContent.title).toBe(FEATURE_CONTENT.NST.TITLE);
      expect(nstContent.subtitle).toBe(FEATURE_CONTENT.NST.SUBTITLE);
      expect(nstContent.link).toBe(FEATURE_CONTENT.NST.LINK);
    });
  });

  describe('getAllFeatures', () => {
    it('debería devolver todas las claves de funcionalidades', () => {
      const allFeatures = spectator.service.getAllFeatures();
      
      expect(allFeatures).toBeInstanceOf(Array);
      expect(allFeatures.length).toBe(4);
      expect(allFeatures).toContain(FEATURE_KEYS.STICKERS_GENERATION);
      expect(allFeatures).toContain(FEATURE_KEYS.STEREOSCOPY);
      expect(allFeatures).toContain(FEATURE_KEYS.PORTRAIT_ANIMATION);
      expect(allFeatures).toContain(FEATURE_KEYS.NST);
    });
  });
  
  describe('getAllFeaturesContent', () => {
    it('debería devolver el contenido de todas las funcionalidades', () => {
      const allFeaturesContent = spectator.service.getAllFeaturesContent();
      
      expect(allFeaturesContent).toBeInstanceOf(Array);
      expect(allFeaturesContent.length).toBe(4);
      
      allFeaturesContent.forEach(feature => {
        expect(feature).toHaveProperty('title');
        expect(feature).toHaveProperty('subtitle');
        expect(feature).toHaveProperty('description');
        expect(feature).toHaveProperty('link');
      });
      
      const titles = allFeaturesContent.map(feature => feature.title);
      expect(titles).toContain(FEATURE_CONTENT.STICKERS.TITLE);
      expect(titles).toContain(FEATURE_CONTENT.STEREOSCOPY.TITLE);
      expect(titles).toContain(FEATURE_CONTENT.PORTRAIT.TITLE);
      expect(titles).toContain(FEATURE_CONTENT.NST.TITLE);
    });
  });
});
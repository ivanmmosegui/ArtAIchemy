import { Injectable } from '@angular/core';
import { FeatureContent } from '../../models/feature-content.model';

// Feature keys
export const FEATURE_KEYS = {
  STICKERS_GENERATION: 'stickersGeneration',
  STEREOSCOPY: 'stereoscopy',
  PORTRAIT_ANIMATION: 'portraitAnimation',
  NST: 'nst'
};

// Feature content literals
export const FEATURE_CONTENT = {
  STICKERS: {
    TITLE: 'Generación de stickers',
    SUBTITLE: 'Crea tus propios stickers en segundos',
    DESCRIPTION: 'Extrae stickers de cualquier imagen con nuestra herramienta de generación de stickers. Simplemente sube tu imagen y deja que ArtAIchemy haga el trabajo por ti.',
    ADDITIONAL_TEXT: 'Usa nuestro canvas interactivo para señalar las áreas que deseas convertir en stickers. Ideal para creadores de contenido, diseñadores y cualquier persona que quiera añadir un toque personal a sus imágenes.',
    IMAGE_SRC: 'assets/images/sticker.png',
    IMAGE_ALT: 'Ejemplo de stickers generados',
    LINK: '/workspace/stickers'
  },
  STEREOSCOPY: {
    TITLE: 'Estereoscopía',
    SUBTITLE: 'Añade profundidad y movimiento',
    DESCRIPTION: 'Visualiza tus fotos en 3D sin salir de casa con nuestro generador de estereogramas. ¿Tienes gafas VR? ¡Perfecto! ¿No las tienes? No hay problema, te ofrecemos formatos para ello.',
    ADDITIONAL_TEXT: 'Selecciona el formato y configura el resultado a tu gusto. Puedes ajustar parámetros para cada formato. Ideal para artistas, fotógrafos y entusiastas de la realidad virtual.',
    IMAGE_SRC: 'assets/images/cover_anaglyph.png',
    IMAGE_ALT: 'Ejemplo de estereograma',
    LINK: '/workspace/stereoscopy'
  },
  PORTRAIT: {
    TITLE: 'Animación de retratos',
    SUBTITLE: 'Da vida a tus retratos',
    DESCRIPTION: 'Convierte tus retratos en vídeos animados, dotando de expresiones faciales. Sube un vídeo con la expresión facial que quieras y, en unos minutos, tendrás tu retrato animado.',
    ADDITIONAL_TEXT: 'Además de la imagen on el retrato, sube un vídeo con la expresión facial que deseas. La persona debe estar de frente y con los hombros relajados. Preferiblemente, el vídeo debe ser grabado en un entorno con buena iluminación y sin movimientos bruscos.',
    IMAGE_SRC: 'assets/videos/portrait.mp4',
    IMAGE_ALT: 'Ejemplo de animar retrato',
    LINK: '/workspace/portrait-animation'
  },
  NST: {
    TITLE: 'Neural Style Transfer',
    SUBTITLE: 'Aplica el estilo de una imagen a otra',
    DESCRIPTION: 'Convierte tus fotos en obras de arte con nuestro generador de transferencia de estilo neural. Sube tu imagen y elige un estilo para aplicarlo.',
    ADDITIONAL_TEXT: 'Combina tu imagen con un estilo artístico para crear algo único. Ideal para artistas, diseñadores y cualquier persona que quiera experimentar con el arte digital.',
    IMAGE_SRC: 'assets/images/nst.webp',
    IMAGE_ALT: '3D Texture Generation Interface',
    LINK: '/workspace/nst'
  }
};

@Injectable({
  providedIn: 'root'
})
export class FeaturesDataService {
  protected featuresContent: Record<string, FeatureContent> = {
    [FEATURE_KEYS.STICKERS_GENERATION]: {
      title: FEATURE_CONTENT.STICKERS.TITLE,
      subtitle: FEATURE_CONTENT.STICKERS.SUBTITLE,
      description: FEATURE_CONTENT.STICKERS.DESCRIPTION,
      additionalText: FEATURE_CONTENT.STICKERS.ADDITIONAL_TEXT,
      imageSrc: FEATURE_CONTENT.STICKERS.IMAGE_SRC,
      imageAlt: FEATURE_CONTENT.STICKERS.IMAGE_ALT,
      link: FEATURE_CONTENT.STICKERS.LINK
    },
    [FEATURE_KEYS.STEREOSCOPY]: {
      title: FEATURE_CONTENT.STEREOSCOPY.TITLE,
      subtitle: FEATURE_CONTENT.STEREOSCOPY.SUBTITLE,
      description: FEATURE_CONTENT.STEREOSCOPY.DESCRIPTION,
      additionalText: FEATURE_CONTENT.STEREOSCOPY.ADDITIONAL_TEXT,
      imageSrc: FEATURE_CONTENT.STEREOSCOPY.IMAGE_SRC,
      imageAlt: FEATURE_CONTENT.STEREOSCOPY.IMAGE_ALT,
      link: FEATURE_CONTENT.STEREOSCOPY.LINK
    },
    [FEATURE_KEYS.PORTRAIT_ANIMATION]: {
      title: FEATURE_CONTENT.PORTRAIT.TITLE,
      subtitle: FEATURE_CONTENT.PORTRAIT.SUBTITLE,
      description: FEATURE_CONTENT.PORTRAIT.DESCRIPTION,
      additionalText: FEATURE_CONTENT.PORTRAIT.ADDITIONAL_TEXT,
      imageSrc: FEATURE_CONTENT.PORTRAIT.IMAGE_SRC,
      imageAlt: FEATURE_CONTENT.PORTRAIT.IMAGE_ALT,
      link: FEATURE_CONTENT.PORTRAIT.LINK,
      isVideo: true
    },
    [FEATURE_KEYS.NST]: {
      title: FEATURE_CONTENT.NST.TITLE,
      subtitle: FEATURE_CONTENT.NST.SUBTITLE,
      description: FEATURE_CONTENT.NST.DESCRIPTION,
      additionalText: FEATURE_CONTENT.NST.ADDITIONAL_TEXT,
      imageSrc: FEATURE_CONTENT.NST.IMAGE_SRC,
      imageAlt: FEATURE_CONTENT.NST.IMAGE_ALT,
      link: FEATURE_CONTENT.NST.LINK
    }
  };

  getFeatureContent(featureKey: string): FeatureContent {
    return this.featuresContent[featureKey] || {} as FeatureContent;
  }

  getAllFeatures(): string[] {
    return Object.keys(this.featuresContent);
  }

  getAllFeaturesContent(): FeatureContent[] {
    return Object.values(this.featuresContent);
  }
}
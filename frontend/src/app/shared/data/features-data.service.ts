import { Injectable } from '@angular/core';

export interface FeatureContent {
  title: string;
  subtitle: string;
  description: string;
  additionalText: string;
  imageSrc: string;
  imageAlt: string;
  link: string;
}

@Injectable({
  providedIn: 'root'
})
export class FeaturesDataService {
  private featuresContent: Record<string, FeatureContent> = {
    stickersGeneration: {
      title: 'Generación de stickers',
      subtitle: 'Crea tus propios stickers en segundos',
      description: 'Extrae stickers de cualquier imagen con nuestra herramienta de generación de stickers. Simplemente sube tu imagen y deja que ArtAIchemy haga el trabajo por ti.',
      additionalText: 'Usa nuestro canvas interactivo para señalar las áreas que deseas convertir en stickers. Ideal para creadores de contenido, diseñadores y cualquier persona que quiera añadir un toque personal a sus imágenes.',
      imageSrc: 'assets/images/image-generation-demo.jpg',
      imageAlt: 'Ejemplo de stickers generados',
      link: '/workspace/stickers'
    },
    stereoscopy: {
      title: 'Estereoscopia',
      subtitle: 'Añade profundidad y movimiento',
      description: 'Visualiza tus fotos en 3D sin salir de casa con nuestro generador de estereogramas. ¿Tienes gafas VR? ¡Perfecto! ¿No las tienes? No hay problema, te ofrecemos formatos para ello.',
      additionalText: 'Selecciona el formato y configura el resultado a tu gusto. Puedes ajustar parámetros para cada formato. Ideal para artistas, fotógrafos y entusiastas de la realidad virtual.',
      imageSrc: 'assets/images/ai-canvas-demo.jpg',
      imageAlt: 'Ejemplo de estereograma',
      link: '/workspace/stereoscopy'
    },
    portraitAnimation: {
      title: 'Animación de retratos',
      subtitle: 'Da vida a tus retratos',
      description: 'Convierte tus retratos en vídeos animados, dotando de expresiones faciales. Sube un vídeo con la expresión facial que quieras y, en unos minutos, tendrás tu retrato animado.',
      additionalText: 'Además de la imagen, sube un vídeo con la expresión que deseas. Mira de frente, con los hombros relajados',
      imageSrc: 'assets/images/3d-texture-demo.jpg',
      imageAlt: 'Ejemplo de animar retrato',
      link: '/workspace/portrait-animation'
    },
    nst: {
      title: 'Neural Style Transfer',
      subtitle: 'Aplica el estilo de una imagen a otra',
      description: 'Convierte tus fotos en obras de arte con nuestro generador de transferencia de estilo neural. Sube tu imagen y elige un estilo para aplicarlo.',
      additionalText: 'Además de la imagen, sube un vídeo con la expresión que deseas. Conviene que el vídeo sea de 512x512 o 256x256 y mires de frente, con los hombros relajados.',
      imageSrc: 'assets/images/3d-texture-demo.jpg',
      imageAlt: '3D Texture Generation Interface',
      link: '/workspace/nst'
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
import { Injectable } from '@angular/core';

export interface GradientPair {
  fromColor: string;
  toColor: string;
}

export interface ColorScheme {
  primary: GradientPair;
  secondary: GradientPair;
  tertiary: GradientPair;
  background: GradientPair;
}

@Injectable({
  providedIn: 'root'
})
export class ColorPaletteService {
  private colorScheme: ColorScheme = {
    primary: {
      fromColor: 'blue-400',
      toColor: 'sky-500'
    },
    secondary: {
      fromColor: 'blue-400',
      toColor: 'cyan-500'
    },
    tertiary: {
      fromColor: 'emerald-400',
      toColor: 'teal-500'
    },
    background: {
      fromColor: 'blue-800/30',
      toColor: 'sky-600/30'
    }
  };

  
  private backgroundGradients: Record<keyof ColorScheme, GradientPair> = {
    primary: {
      fromColor: 'blue-800/30',
      toColor: 'sky-600/30'
    },
    secondary: {
      fromColor: 'blue-700/30',
      toColor: 'cyan-600/30'
    },
    tertiary: {
      fromColor: 'emerald-800/30',
      toColor: 'teal-700/30'
    },
    background: {
      fromColor: 'slate-800/40',
      toColor: 'gray-900/40'
    }
  };

  private featureColorMap: Record<string, keyof ColorScheme> = {
    imageGeneration: 'primary',
    aiCanvas: 'secondary',
    textureGeneration: 'tertiary'
  };

  getTextGradient(featureKey: string): GradientPair {
    const colorKey = this.featureColorMap[featureKey] || 'primary';
    return this.colorScheme[colorKey];
  }

  getBackgroundGradient(featureKey: string): GradientPair {
    const colorKey = this.featureColorMap[featureKey] || 'primary';
    return this.backgroundGradients[colorKey];
  }

  getColorSchemeByIndex(index: number): keyof ColorScheme {
    const schemes = Object.keys(this.colorScheme) as Array<keyof ColorScheme>;
    return schemes[index % schemes.length];
  }
}
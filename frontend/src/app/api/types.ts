export interface BaseImageRequest {
    mainImage: string;
}

export interface NSTRequest extends BaseImageRequest {
    styleImage: string;
}

export interface StickersRequest extends BaseImageRequest {
    boxes: number[][];
    greenPoints: number[][]; 
    redPoints: number[][];
}

export interface ImageResponse {
    base64: string;
}

export interface ImageListResponse {
    base64List: string[];
}

export type FileTypeValue = 'side-by-side' | 'anaglyph' | 'wiggle-gif';

export interface StereoscopyForm {
  firstStep: {
    fileType: { label: string; value: FileTypeValue };
    borderColor: { r: number; g: number; b: number };
    borderColorAlpha: number;
    borderWidth: number;
  };
  sideBySide?: {
    type: { label: string; value: string };
    squash: boolean;
    dividerWidth: number;
  };
  anaglyph?: {
    method: string;
    colorScheme: string;
    lumaCoding: string;
  };
  wiggleGif?: {
    duration: number;
  };
  finalStep: {
    outputFilename: string;
    outputFormat: string;
  };
}
export interface BaseImageRequest {
    mainImage: string;
}

export interface NSTRequest extends BaseImageRequest {
    styleImage: string;
}

export interface PortraitAnimationRequest extends BaseImageRequest {
    animationVideo: string;
}

export interface StickersRequest extends BaseImageRequest {
    boxes: number[][];
    greenPoints: number[][]; 
    redPoints: number[][];
}

export interface FileResponse {
    base64: string;
}

export interface FileListResponse {
    base64List: string[];
}

// Para tests
export const createFileListResponse = (base64List: string[]): FileListResponse => {
    return { base64List: base64List }; 
}

// Para tests
export const createFileResponse = (base64: string): FileResponse => {
    return { base64: base64 }; 
}

export interface PickableFile {
  id: string;
  base64: string;
  selected: boolean;
  name?: string;
  isVideo?: boolean;
}

// Para tests
export const createTestPickableFile = (base64:string): PickableFile => {
  return {
    id: Math.random().toString(36).substring(2, 15),
    base64: base64,
    selected: false,
    name: 'test-file-' + Math.floor(Math.random() * 1000),
    isVideo: false
  };
}

export type FileTypeValue = 'side-by-side' | 'anaglyph' | 'wiggle-gif';

export interface StereoscopyForm {
  firstStep: {
    fileType: { label: string; value: FileTypeValue };
  };
  sideBySide?: {
    borderColor: { r: number; g: number; b: number };
    borderColorAlpha: number;
    borderWidth: number;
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

export enum ResultFileType {
  PNG = 'png',
  JPEG = 'jpg',
  GIF = 'gif',
  MP4 = 'mp4'
}
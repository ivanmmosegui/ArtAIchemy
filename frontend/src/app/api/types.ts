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
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiRoutes } from '../api/api-routes';
import {
  BaseImageRequest,
  ImageResponse,
  NSTRequest,
  StickersRequest,
} from '../api/types';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  constructor(private http: HttpClient) {}

  getCroppedImage(image: string): Observable<ImageResponse> {
    const body: BaseImageRequest = { mainImage: image };
    return this.http.post<ImageResponse>(ApiRoutes.backgroundRemoval(), body);
  }

  getNSTImage(baseImage: string, nstImage: string): Observable<ImageResponse> {
    const body: NSTRequest = { mainImage: baseImage, styleImage: nstImage };
    return this.http.post<ImageResponse>(ApiRoutes.neuralStyleTransfer(), body);
  }

  getUpscaledImage(image: string): Observable<ImageResponse> {
    const body: BaseImageRequest = { mainImage: image };
    return this.http.post<ImageResponse>(ApiRoutes.upscaling(), body);
  }

  generateStickers(req: StickersRequest): Observable<ImageResponse> {
    return this.http.post<ImageResponse>(ApiRoutes.stickers(), req);
  }

  generateStereoscopy(image: string): Observable<ImageResponse> {
    const body: BaseImageRequest = { mainImage: image };
    return this.http.post<ImageResponse>(ApiRoutes.stereoscopy(), body);
  }

  pingBackend(): Observable<{ message: string }> {
    return this.http.get<{ message: string }>(ApiRoutes.getPing());
  }
}

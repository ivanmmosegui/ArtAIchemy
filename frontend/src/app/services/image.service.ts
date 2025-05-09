import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiRoutes } from '../api/api-routes';
import {
  BaseImageRequest,
  ImageListResponse,
  ImageResponse,
  NSTRequest,
  StereoscopyForm,
  StickersRequest,
} from '../api/types';
import { mapStereoscopyFormToDto } from '../features/stereoscopy/stereoscopy.mapper';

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

  generateStickers(req: StickersRequest): Observable<ImageListResponse> {
    return this.http.post<ImageListResponse>(ApiRoutes.stickers(), req);
  }

  generateStereoscopy(image: string, pairImage: string, form: StereoscopyForm): Observable<ImageResponse> {
    const stereoscopyDto = mapStereoscopyFormToDto(form);
    const payload = { mainImage: image, pairImage: pairImage, ...stereoscopyDto };
    return this.http.post<ImageResponse>(ApiRoutes.stereoscopy(), payload);
  }

  generatePortraitAnimation(image: string, video: string): Observable<ImageResponse> {
    const payload = { mainImage: image, animationVideo: video };
    return this.http.post<ImageResponse>(ApiRoutes.portraitAnimation(), payload);
  }
  

  pingBackend(): Observable<{ message: string }> {
    return this.http.get<{ message: string }>(ApiRoutes.getPing());
  }
}

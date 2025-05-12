import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiRoutes } from '../api/api-routes';
import {
  BaseImageRequest,
  FileListResponse,
  FileResponse,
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

  getCroppedImage(image: string): Observable<FileResponse> {
    const body: BaseImageRequest = { mainImage: image };
    return this.http.post<FileResponse>(ApiRoutes.backgroundRemoval(), body);
  }

  getNSTImage(baseImage: string, nstImage: string): Observable<FileResponse> {
    const body: NSTRequest = { mainImage: baseImage, styleImage: nstImage };
    return this.http.post<FileResponse>(ApiRoutes.neuralStyleTransfer(), body);
  }

  getUpscaledImage(image: string): Observable<FileResponse> {
    const body: BaseImageRequest = { mainImage: image };
    return this.http.post<FileResponse>(ApiRoutes.upscaling(), body);
  }

  generateStickers(req: StickersRequest): Observable<FileListResponse> {
    return this.http.post<FileListResponse>(ApiRoutes.stickers(), req);
  }

  generateStereoscopy(image: string, pairImage: string, form: StereoscopyForm): Observable<FileResponse> {
    const stereoscopyDto = mapStereoscopyFormToDto(form);
    const body = { mainImage: image, pairImage: pairImage, ...stereoscopyDto };
    return this.http.post<FileResponse>(ApiRoutes.stereoscopy(), body);
  }

  generatePortraitAnimation(image: string, video: string): Observable<FileResponse> {
    const body = { mainImage: image, animationVideo: video };
    return this.http.post<FileResponse>(ApiRoutes.portraitAnimation(), body);
  }
  

  pingBackend(): Observable<{ message: string }> {
    return this.http.get<{ message: string }>(ApiRoutes.getPing());
  }
}

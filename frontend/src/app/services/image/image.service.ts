import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ApiRoutes } from '../../api/api-routes';
import {
  BaseImageRequest,
  FileListResponse,
  FileResponse,
  NSTRequest,
  PortraitAnimationRequest,
  StereoscopyForm,
  StickersRequest,
} from '../../api/types';
import { mapStereoscopyFormToDto } from '../../features/stereoscopy/stereoscopy.mapper';

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  constructor(private http: HttpClient) {}

  getCroppedImage(image: string): Observable<FileResponse> {
    const body: BaseImageRequest = { mainImage: image };
    return this.http.post<FileResponse>(ApiRoutes.backgroundRemoval(), body).pipe(
      catchError(error => throwError(() => error))
    );
  }

  generateNSTImage(baseImage: string, nstImage: string): Observable<FileResponse> {
    const body: NSTRequest = { mainImage: baseImage, styleImage: nstImage };
    return this.http.post<FileResponse>(ApiRoutes.neuralStyleTransfer(), body).pipe(
      catchError(error => throwError(() => error))
    );
  }

  getUpscaledImage(image: string): Observable<FileResponse> {
    const body: BaseImageRequest = { mainImage: image };
    return this.http.post<FileResponse>(ApiRoutes.upscaling(), body).pipe(
      catchError(error => throwError(() => error))
    );
  }

  generateStickers(req: StickersRequest): Observable<FileListResponse> {
    return this.http.post<FileListResponse>(ApiRoutes.stickers(), req).pipe(
      catchError(error => throwError(() => error))
    );
  }

  generateStereoscopy(image: string, pairImage: string, form: StereoscopyForm): Observable<FileResponse> {
    const stereoscopyDto = mapStereoscopyFormToDto(form);
    const body = { mainImage: image, pairImage: pairImage, ...stereoscopyDto };
    return this.http.post<FileResponse>(ApiRoutes.stereoscopy(), body).pipe(
      catchError(error => throwError(() => error))
    );
  }

  generatePortraitAnimation(image: string, video: string): Observable<FileResponse> {
    const body : PortraitAnimationRequest = { mainImage: image, animationVideo: video };
    return this.http.post<FileResponse>(ApiRoutes.portraitAnimation(), body).pipe(
      catchError(error => throwError(() => error))
    );
  }
}

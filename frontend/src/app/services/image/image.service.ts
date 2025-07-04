import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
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
    return this.http.post<FileResponse>(ApiRoutes.backgroundRemoval(), body);
  }

  generateNSTImage(baseImage: string, nstImage: string): Observable<FileResponse> {
    const body: NSTRequest = { mainImage: baseImage, styleImage: nstImage };
    return this.http.post<FileResponse>(ApiRoutes.neuralStyleTransfer(), body);
  }
  
  getUpscaledImage(image: string, scale: number = 4): Observable<FileResponse> {
    const body: BaseImageRequest & { scale: number } = { mainImage: image, scale };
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
    const body : PortraitAnimationRequest = { mainImage: image, animationVideo: video };
    return this.http.post<FileResponse>(ApiRoutes.portraitAnimation(), body);
  }

  setBackgroundColor(image: string, color: string = '255,255,255'): Observable<FileResponse> {
    const body: BaseImageRequest & { color: string } = { mainImage: image, color };
    return this.http.post<FileResponse>(ApiRoutes.setBackgroundColor(), body);
  }
  
  applyFilter(image: string, filterType: string, value?: number): Observable<FileResponse> {
    const body: BaseImageRequest & { filterType: string, value?: number } = { 
      mainImage: image, 
      filterType, 
      ...(value !== undefined && { value }) 
    };
    return this.http.post<FileResponse>(ApiRoutes.applyFilter(), body);
  }
}
